import { useEffect } from 'react';
import { useAppState } from '../../state/AppStateContext';
import {
  registerFcmTokenForUser,
  requestNotificationPermission,
  setupNotificationListeners,
} from '../../services/notificationService';

export default function NotificationBootstrap() {
  const { user } = useAppState();

  useEffect(() => {
    let cleanup: undefined | (() => void);

    const init = async () => {
      const granted = await requestNotificationPermission();
      if (!granted) {
        return;
      }

      await registerFcmTokenForUser(user?.email);
      cleanup = setupNotificationListeners(user?.email);
    };

    init().catch(() => undefined);

    return () => {
      cleanup?.();
    };
  }, [user?.email]);

  return null;
}
