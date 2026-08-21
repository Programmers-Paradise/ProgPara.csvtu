import { NextResponse } from "next/server";
import { sendQueryEmail } from "@/lib/nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, name, email, subject, message, club, reason } = body;

    if (!type) {
      return NextResponse.json(
        { success: false, error: "Query type is required." },
        { status: 400 }
      );
    }

    if (type === "contact") {
      if (!name || !email || !message) {
        return NextResponse.json(
          { success: false, error: "Name, email, and message are required." },
          { status: 400 }
        );
      }

      const emailSubject = `[Website Query] ${subject || `Message from ${name}`}`;
      const textContent = `New Contact Form Query\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || "N/A"}\nTimestamp: ${new Date().toISOString()}\n\nMessage:\n${message}`;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #7C3AED; border-radius: 12px; background-color: #0A0A0F; color: #F5F3FF;">
          <h2 style="color: #A78BFA; border-bottom: 2px solid #7C3AED; padding-bottom: 10px; margin-top: 0;">⚡ New Contact Query - PPTS Portal</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; color: #F5F3FF;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 120px; color: #C4B5FD;">Name:</td>
              <td style="padding: 8px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #A78BFA;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Subject:</td>
              <td style="padding: 8px 0;">${escapeHtml(subject || "General Inquiry")}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Date:</td>
              <td style="padding: 8px 0;">${new Date().toLocaleString()}</td>
            </tr>
          </table>
          <div style="background-color: #12111A; padding: 15px; border-radius: 8px; border: 1px solid #7C3AED;">
            <h4 style="margin-top: 0; color: #C4B5FD;">Message Content:</h4>
            <p style="white-space: pre-wrap; line-height: 1.6; margin-bottom: 0;">${escapeHtml(message)}</p>
          </div>
          <p style="font-size: 11px; color: #9C94B8; margin-top: 20px; text-align: center;">Direct query dispatch via ProgPara Technical Society SMTP Service</p>
        </div>
      `;

      await sendQueryEmail({
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
        replyTo: email,
      });

      return NextResponse.json({
        success: true,
        message: "Your query has been dispatched directly to our mail server!",
      });
    }

    if (type === "club_application") {
      if (!name || !email || !club) {
        return NextResponse.json(
          { success: false, error: "Name, email, and selected club are required." },
          { status: 400 }
        );
      }

      const emailSubject = `[Club Application] ${name} applied for ${club}`;
      const textContent = `New Club Join Application\n\nApplicant Name: ${name}\nApplicant Email: ${email}\nSelected Club: ${club}\nReason/Pitch: ${reason || "N/A"}\nTimestamp: ${new Date().toISOString()}`;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #7C3AED; border-radius: 12px; background-color: #0A0A0F; color: #F5F3FF;">
          <h2 style="color: #A78BFA; border-bottom: 2px solid #7C3AED; padding-bottom: 10px; margin-top: 0;">🤝 New Club Member Application</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; color: #F5F3FF;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #C4B5FD;">Applicant Name:</td>
              <td style="padding: 8px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Applicant Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #A78BFA;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Target Club:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #EC4899;">${escapeHtml(club)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #C4B5FD;">Date:</td>
              <td style="padding: 8px 0;">${new Date().toLocaleString()}</td>
            </tr>
          </table>
          <div style="background-color: #12111A; padding: 15px; border-radius: 8px; border: 1px solid #7C3AED;">
            <h4 style="margin-top: 0; color: #C4B5FD;">Reason / Pitch:</h4>
            <p style="white-space: pre-wrap; line-height: 1.6; margin-bottom: 0;">${escapeHtml(reason || "No specific reason provided.")}</p>
          </div>
          <p style="font-size: 11px; color: #9C94B8; margin-top: 20px; text-align: center;">Direct application dispatch via ProgPara Technical Society SMTP Service</p>
        </div>
      `;

      await sendQueryEmail({
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
        replyTo: email,
      });

      return NextResponse.json({
        success: true,
        message: "Your club application has been sent directly to the PPTS core team!",
      });
    }

    if (type === "event_subscription") {
      if (!email) {
        return NextResponse.json(
          { success: false, error: "Email address is required." },
          { status: 400 }
        );
      }

      const emailSubject = `[Newsletter Subscription] New subscriber: ${email}`;
      const textContent = `New Event & Newsletter Subscription Request\n\nSubscriber Email: ${email}\nTimestamp: ${new Date().toISOString()}`;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #7C3AED; border-radius: 12px; background-color: #0A0A0F; color: #F5F3FF;">
          <h2 style="color: #A78BFA; border-bottom: 2px solid #7C3AED; padding-bottom: 10px; margin-top: 0;">🔔 New Event Update Subscriber</h2>
          <p style="line-height: 1.6;">The following user subscribed to upcoming hackathons and workshop announcements:</p>
          <div style="background-color: #12111A; padding: 15px; border-radius: 8px; border: 1px solid #7C3AED; font-family: monospace; color: #C4B5FD;">
            <strong>Email:</strong> ${escapeHtml(email)}
          </div>
          <p style="font-size: 11px; color: #9C94B8; margin-top: 20px; text-align: center;">Direct subscription alert via ProgPara Technical Society SMTP Service</p>
        </div>
      `;

      await sendQueryEmail({
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
        replyTo: email,
      });

      return NextResponse.json({
        success: true,
        message: "You have successfully subscribed to event notifications!",
      });
    }

    return NextResponse.json(
      { success: false, error: `Unsupported query type: ${type}` },
      { status: 400 }
    );
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Failed to send email via SMTP";
    console.error("SMTP Query Send Error:", error);
    return NextResponse.json(
      { success: false, error: errMessage },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
