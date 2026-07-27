import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN || "8969252436:AAF8e2JhUPxvGyFsYDoGGIkx3VcCbX5JVG8";
    let chatId = process.env.TELEGRAM_CHAT_ID;

    // Auto-discover chatId if missing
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
        { success: false, message: "Chat ID not found" },
        { status: 400 }
      );
    }

    const userAgent = req.headers.get("user-agent") || "Unknown Device";
    const referer = req.headers.get("referer") || "Direct / Bookmark";
    const dateStr = new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" });

    // Determine basic device type
    const isMobile = /mobile|iphone|ipad|android/i.test(userAgent);
    const deviceType = isMobile ? "📱 هاتف محمول (Mobile)" : "💻 كمبيوتر (Desktop)";

    const text =
      `🌐 *زيارة جديدة للموقع (New Visitor)* 🚀\n\n` +
      `👤 *شخص ما يتصفح موقعك الآن!*\n` +
      `📅 *الوقت:* \`${dateStr}\` (توقيت القاهرة)\n` +
      `💻 *الجهاز:* ${deviceType}\n` +
      `🔗 *المصدر:* \`${referer}\``;

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const res = await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
    });

    const data = await res.json();
    return NextResponse.json({ success: true, telegram: data });
  } catch (error) {
    console.error("Visitor notification error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
