import { Alert, Platform } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { navigateToDeliveries } from '../navigation/navigationRef';

const USERS_COLLECTION = 'users';

const getDriverDocId = (email?: string) => {
  if (!email) {
    return null;
  }

  return email.trim().toLowerCase();
};

const openTargetScreen = (message?: FirebaseMessagingTypes.RemoteMessage) => {
  const target =
    message?.data?.screen ||
    (message?.notification?.body?.toLowerCase().includes('deliver') ? 'Deliveries' : '');

  if (!target || target === 'Deliveries') {
    navigateToDeliveries();
  }
};

export const requestNotificationPermission = async () => {
  const status = await messaging().requestPermission();
  const enabled =
    status === messaging.AuthorizationStatus.AUTHORIZED ||
    status === messaging.AuthorizationStatus.PROVISIONAL;

  return enabled;
};

export const registerFcmTokenForUser = async (email?: string) => {
  const docId = getDriverDocId(email);
  if (!docId) {
    return;
  }

  await messaging().registerDeviceForRemoteMessages();
  const token = await messaging().getToken();
  if (!token) {
    return;
  }

  await firestore().collection(USERS_COLLECTION).doc(docId).set(
    {
      email: docId,
      fcmTokens: firestore.FieldValue.arrayUnion(token),
      updatedAt: firestore.FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
};

export const setupNotificationListeners = (email?: string) => {
  const onForegroundUnsubscribe = messaging().onMessage(async remoteMessage => {
    const title = remoteMessage.notification?.title || 'New delivery assigned';
    const body =
      remoteMessage.notification?.body ||
      'You have a new assigned delivery. Tap to open deliveries.';

    Alert.alert(title, body, [
      {
        text: 'Open Deliveries',
        onPress: () => openTargetScreen(remoteMessage),
      },
      { text: 'Dismiss', style: 'cancel' },
    ]);
  });

  const onOpenedUnsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
    openTargetScreen(remoteMessage);
  });

  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        openTargetScreen(remoteMessage);
      }
    });

  const onTokenRefreshUnsubscribe = messaging().onTokenRefresh(async newToken => {
    const docId = getDriverDocId(email);
    if (!docId || !newToken) {
      return;
    }

    await firestore().collection(USERS_COLLECTION).doc(docId).set(
      {
        email: docId,
        fcmTokens: firestore.FieldValue.arrayUnion(newToken),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
  });

  // Android shows permission prompt only on API 33+; keep listener setup shared.
  if (Platform.OS === 'android') {
    messaging().setAutoInitEnabled(true).catch(() => undefined);
  }

  return () => {
    onForegroundUnsubscribe();
    onOpenedUnsubscribe();
    onTokenRefreshUnsubscribe();
  };
};
