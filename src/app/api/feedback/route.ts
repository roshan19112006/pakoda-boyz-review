import { NextRequest, NextResponse } from "next/server";
import { saveStoredFeedback, getStoredFeedback, getStoredStats } from "@/lib/server-db";
import { sendAdminWhatsAppNotification } from "@/lib/whatsapp";
import { FeedbackSubmission } from "@/lib/types";

export const dynamic = "force-dynamic";

/**
 * POST /api/feedback
 * Processes 1 or 2-star customer feedback:
 * 1. Validates feedback
 * 2. Saves to database (Supabase + local fallback)
 * 3. Sends WhatsApp notification to Admin (9003096662)
 * 4. Returns confirmation response
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const rating = Number(body.rating);
    const feedback = typeof body.feedback === "string" ? body.feedback.trim() : "";
    const customerName = typeof body.customer_name === "string" ? body.customer_name.trim() : "";
    const customerContact = typeof body.customer_contact === "string" ? body.customer_contact.trim() : "";
    const reasons = Array.isArray(body.reasons) ? body.reasons : [];
    const source = body.source || "nfc_qr_landing";

    // 1. Validation
    if (!rating || (rating !== 1 && rating !== 2)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid rating. Only private 1 or 2 star feedback is processed here.",
        },
        { status: 400 }
      );
    }

    if (!feedback || feedback.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter your feedback before submitting.",
        },
        { status: 400 }
      );
    }

    // Format current IST date and time
    const now = new Date();
    const submissionDate = now.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "Asia/Kolkata",
    });
    const submissionTime = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });

    const restaurantName = "Pakoda Boyz Biryani";
    const feedbackId = `fb_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // 2. Trigger Admin WhatsApp Notification
    const waResult = await sendAdminWhatsAppNotification({
      restaurantName,
      rating,
      feedback,
      date: submissionDate,
      time: submissionTime,
    });

    // 3. Save to database
    const feedbackRecord: FeedbackSubmission = {
      id: feedbackId,
      restaurant_name: restaurantName,
      rating,
      feedback_message: feedback,
      submission_date: submissionDate,
      submission_time: submissionTime,
      whatsapp_status: waResult.status,
      whatsapp_details: {
        recipient: waResult.recipient,
        sent_at: waResult.sentAt,
        service: waResult.service,
        message_preview: waResult.message,
      },
      reasons,
      customer_name: customerName || "Anonymous Guest",
      customer_contact: customerContact || undefined,
      source,
      created_at: now.toISOString(),
    };

    const saveResult = await saveStoredFeedback(feedbackRecord);

    if (!saveResult.success) {
      console.warn("Storage warning:", saveResult.error);
    }

    // 4. Return success response
    return NextResponse.json(
      {
        success: true,
        id: feedbackId,
        restaurant_name: restaurantName,
        rating,
        feedback_message: feedback,
        submission_date: submissionDate,
        submission_time: submissionTime,
        whatsapp_status: waResult.status,
        whatsapp_recipient: waResult.recipient,
        message:
          "Thank you for your feedback! We appreciate your time and will work to improve your experience.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("API /api/feedback error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error occurred while submitting feedback.",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/feedback
 * Retrieve feedback list or stats
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const view = searchParams.get("view");

    if (view === "stats") {
      const stats = await getStoredStats();
      return NextResponse.json({ success: true, stats });
    }

    const items = await getStoredFeedback();
    return NextResponse.json({ success: true, count: items.length, data: items });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to retrieve feedback" },
      { status: 500 }
    );
  }
}
