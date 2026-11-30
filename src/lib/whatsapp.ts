/**
 * WhatsApp Notification Service for Pakoda Boyz Biryani Admin
 * Admin Number: 9489447111 (India +91)
 */

export const ADMIN_WHATSAPP_NUMBER = "9489447111";
export const ADMIN_WHATSAPP_INTERNATIONAL = "919489447111";

export interface WhatsAppNotificationPayload {
  restaurantName: string;
  rating: number;
  feedback: string;
  date: string;
  time: string;
}

export interface WhatsAppSendResult {
  success: boolean;
  status: "sent" | "mock_dispatched" | "logged" | "failed";
  service: string;
  recipient: string;
  message: string;
  error?: string;
  sentAt: string;
}

/**
 * Format the exact WhatsApp notification message required:
 *
 * NEW CUSTOMER FEEDBACK
 * 
 * Restaurant: Pakoda Boyz Biryani
 * Rating: 1 or 2 Stars
 * Feedback: [Customer's submitted feedback]
 * Date: [Submission date]
 * Time: [Submission time]
 */
export function formatWhatsAppMessage(payload: WhatsAppNotificationPayload): string {
  const ratingText = payload.rating === 1 ? "1 Star" : `${payload.rating} Stars`;
  return [
    `*NEW CUSTOMER FEEDBACK*`,
    ``,
    `Restaurant: ${payload.restaurantName}`,
    `Rating: ${ratingText}`,
    `Feedback: ${payload.feedback}`,
    `Date: ${payload.date}`,
    `Time: ${payload.time}`,
  ].join("\n");
}

/**
 * Dispatches WhatsApp Notification to Admin (9489447111)
 * Supports WhatsApp Business Cloud API (Meta), Twilio WhatsApp, or secure audit log fallback.
 */
export async function sendAdminWhatsAppNotification(
  payload: WhatsAppNotificationPayload
): Promise<WhatsAppSendResult> {
  const messageText = formatWhatsAppMessage(payload);
  const now = new Date().toISOString();

  // 1. Check for Meta WhatsApp Business Cloud API
  const metaToken = process.env.WHATSAPP_API_TOKEN;
  const metaPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (metaToken && metaPhoneId) {
    try {
      const url = `https://graph.facebook.com/v21.0/${metaPhoneId}/messages`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${metaToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: ADMIN_WHATSAPP_INTERNATIONAL,
          type: "text",
          text: { preview_url: false, body: messageText },
        }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log(`[WHATSAPP_CLOUD_API] Message successfully sent to ${ADMIN_WHATSAPP_NUMBER}`);
        return {
          success: true,
          status: "sent",
          service: "whatsapp_cloud_api",
          recipient: ADMIN_WHATSAPP_NUMBER,
          message: messageText,
          sentAt: now,
        };
      } else {
        console.error("[WHATSAPP_CLOUD_API] Meta API error:", data);
      }
    } catch (err: any) {
      console.error("[WHATSAPP_CLOUD_API] Network error:", err.message);
    }
  }

  // 2. Check for Twilio WhatsApp API
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioAuth = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_WHATSAPP_FROM || "whatsapp:+14155238886";

  if (twilioSid && twilioAuth) {
    try {
      const authHeader = Buffer.from(`${twilioSid}:${twilioAuth}`).toString("base64");
      const bodyParams = new URLSearchParams({
        From: twilioFrom.startsWith("whatsapp:") ? twilioFrom : `whatsapp:${twilioFrom}`,
        To: `whatsapp:+${ADMIN_WHATSAPP_INTERNATIONAL}`,
        Body: messageText,
      });

      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${authHeader}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: bodyParams.toString(),
        }
      );

      const twilioRes = await res.json();
      if (res.ok) {
        console.log(`[TWILIO_WHATSAPP] Notification sent to ${ADMIN_WHATSAPP_NUMBER}`);
        return {
          success: true,
          status: "sent",
          service: "twilio_whatsapp",
          recipient: ADMIN_WHATSAPP_NUMBER,
          message: messageText,
          sentAt: now,
        };
      } else {
        console.error("[TWILIO_WHATSAPP] Error:", twilioRes);
      }
    } catch (err: any) {
      console.error("[TWILIO_WHATSAPP] Network error:", err.message);
    }
  }

  // 3. Check for Custom Webhook
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient: ADMIN_WHATSAPP_NUMBER,
          formattedMessage: messageText,
          payload,
          timestamp: now,
        }),
      });
      if (res.ok) {
        return {
          success: true,
          status: "sent",
          service: "custom_webhook",
          recipient: ADMIN_WHATSAPP_NUMBER,
          message: messageText,
          sentAt: now,
        };
      }
    } catch (err: any) {
      console.error("[WHATSAPP_WEBHOOK] Error:", err.message);
    }
  }

  // 4. Default Backend Logging & Mock Dispatcher
  // When external API keys are not supplied yet, safely log and audit the message.
  console.log("=================================================");
  console.log("📲 [WHATSAPP DISPATCHER] NOTIFICATION FOR ADMIN:");
  console.log(`To: +91 ${ADMIN_WHATSAPP_NUMBER}`);
  console.log("-------------------------------------------------");
  console.log(messageText);
  console.log("=================================================");

  return {
    success: true,
    status: "mock_dispatched",
    service: "backend_dispatcher",
    recipient: ADMIN_WHATSAPP_NUMBER,
    message: messageText,
    sentAt: now,
  };
}
