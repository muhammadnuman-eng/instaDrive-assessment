const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const logger = require('firebase-functions/logger');
const admin = require('firebase-admin');

admin.initializeApp();

exports.sendDeliveryNotification = onDocumentCreated(
  {
    document: 'deliveries/{deliveryId}',
    region: 'us-central1',
  },
  async event => {
    const delivery = event.data?.data();
    const deliveryId = event.params.deliveryId;

    if (!delivery) {
      logger.warn('Delivery payload missing', { deliveryId });
      return;
    }

    const assignedDriverId = delivery.assignedDriverId;
    if (!assignedDriverId) {
      logger.warn('assignedDriverId missing', { deliveryId });
      return;
    }

    const userRef = admin.firestore().collection('users').doc(assignedDriverId);
    const userSnap = await userRef.get();
    const userData = userSnap.data() || {};
    const tokens = Array.isArray(userData.fcmTokens) ? userData.fcmTokens : [];

    if (tokens.length === 0) {
      logger.info('No FCM tokens found for driver', { assignedDriverId, deliveryId });
      return;
    }

    const title = 'New Delivery Assigned';
    const body = `Order ${delivery.orderId || deliveryId} is ready for dispatch.`;

    const response = await admin.messaging().sendEachForMulticast({
      tokens,
      notification: { title, body },
      data: {
        screen: 'Deliveries',
        deliveryId,
        assignedDriverId: String(assignedDriverId),
      },
      android: {
        priority: 'high',
      },
    });

    const invalidTokens = [];
    response.responses.forEach((result, index) => {
      if (
        !result.success &&
        (result.error?.code === 'messaging/registration-token-not-registered' ||
          result.error?.code === 'messaging/invalid-registration-token')
      ) {
        invalidTokens.push(tokens[index]);
      }
    });

    if (invalidTokens.length > 0) {
      await userRef.update({
        fcmTokens: admin.firestore.FieldValue.arrayRemove(...invalidTokens),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    logger.info('Delivery push processed', {
      deliveryId,
      assignedDriverId,
      sent: response.successCount,
      failed: response.failureCount,
      invalidRemoved: invalidTokens.length,
    });
  },
);
