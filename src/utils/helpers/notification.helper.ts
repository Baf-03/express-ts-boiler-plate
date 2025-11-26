import { messaging } from "../../config/firebase_config";

interface NotificationPayload {
  deviceToken: string;
  title: string;
  body: string;
  data?: Record<string, string>;
}

/**
 * Send push notification via Firebase Cloud Messaging
 */
export async function sendNotification(
  deviceToken: string,
  body: string,
  title: string,
  data?: Record<string, string>
): Promise<string | undefined> {
  try {
    const payload = {
      notification: {
        title,
        body,
      },
      data,
      apns: {
        payload: {
          aps: {
            sound: "default",
          },
        },
        headers: {
          "apns-priority": "10",
        },
      },
      token: deviceToken,
    };

    return await messaging.send(payload);
  } catch (error) {
    console.error("Error sending notification:", error);
    return undefined;
  }
}

/**
 * Send notification to multiple devices
 */
export async function sendMulticastNotification(
  deviceTokens: string[],
  title: string,
  body: string
): Promise<void> {
  const promises = deviceTokens.map((token) => sendNotification(token, body, title));
  await Promise.allSettled(promises);
}

