import { NextResponse } from "next/server";

export async function POST() {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN || "8969252436:AAF8e2JhUPxvGyFsYDoGGIkx3VcCbX5JVG8";
    let chatId = process.env.TELEGRAM_CHAT_ID;

    // If chat ID is missing in env, try auto-discovering from getUpdates
    if (!chatId) {
      try {
        const updatesRes = await fetch(`https://api.telegram.org/bot${botToken}/getUpdates`);
        const updatesData = await updatesRes.json();
        if (updatesData.ok && updatesData.result && updatesData.result.length > 0) {
          const lastMsg = updatesData.result[updatesData.result.length - 1];
          chatId = lastMsg?.message?.chat?.id || lastMsg?.channel_post?.chat?.id;
        }
      } catch (e) {
        console.error("Failed to auto-discover Chat ID:", e);
      }
    }

    if (!chatId) {
      return NextResponse.json(
        {
          success: false,
          message: "Chat ID not found. Please send a message or click Start on @KamalProfolioBot in Telegram first.",
        },
        { status: 400 }
      );
    }

    const dateStr = new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" });

    const text =
      `📄 *إشعار تحميل السيرة الذاتية (CV)*\n\n` +
      `👤 *قام زائر بفتح/تحميل الـ CV الآن!*\n` +
      `📅 *التاريخ والوقت:* \`${dateStr}\` (توقيت القاهرة)\n` +
      `🌐 *الموقع:* Kamal Sroor Portfolio\n` +
      `🔗 [عرض الـ CV على Google Drive](https://drive.google.com/file/d/1tsFAh_E2qMP1FzHO3a_T-bpTGFnT_sQ4/view?usp=sharing)`;

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const res = await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown",
        disable_web_page_preview: false,
      }),
    });

    const data = await res.json();
    return NextResponse.json({ success: true, telegram: data });
  } catch (error) {
    console.error("Telegram notification error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
