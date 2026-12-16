import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedTypes = new Set(["Suggestion", "Bug report", "General feedback"]);

function clean(value: FormDataEntryValue | null, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  if (clean(formData.get("company"), 100)) {
    return NextResponse.json({ ok: true });
  }

  const requestedType = clean(formData.get("feedbackType"), 40);
  const feedbackType = allowedTypes.has(requestedType) ? requestedType : "General feedback";
  const message = clean(formData.get("message"), 2000);
  const contact = clean(formData.get("contact"), 200);

  if (!message) {
    return NextResponse.json({ ok: false, error: "Message is required." }, { status: 400 });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return NextResponse.json({ ok: false, error: "Feedback delivery is not configured." }, { status: 503 });
  }

  const telegramMessage = [
    "New suggestion / feedback from Threej Games",
    "",
    `Type: ${feedbackType}`,
    `From: ${contact || "Anonymous"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: telegramMessage,
      disable_web_page_preview: true,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "Feedback could not be delivered." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
