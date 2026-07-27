export const sendTelegramNotification = async (
  type: "cv" | "visit",
  extraDetails?: string
) => {
  const botToken = "8969252436:AAF8e2JhUPxvGyFsYDoGGIkx3VcCbX5JVG8";

  const dateStr = new Date().toLocaleString("en-US", {
    timeZone: "Africa/Cairo",
  });

  const isMobile =
    typeof navigator !== "undefined" &&
    /mobile|iphone|ipad|android/i.test(navigator.userAgent);
  const deviceType = isMobile ? "📱 هاتف محمول (Mobile)" : "💻 كمبيوتر (Desktop)";

  let text = "";
  if (type === "cv") {
    text =
      `📄 *إشعار تحميل السيرة الذاتية (CV)*\n\n` +
      `👤 *قام زائر بفتح/تحميل الـ CV الآن!*\n` +
      `📅 *الوقت:* \`${dateStr}\` (توقيت القاهرة)\n` +
      `💻 *الجهاز:* ${deviceType}\n` +
      `🌐 *الموقع:* [kamal-sroor.online](https://kamal-sroor.online)\n` +
      `🔗 [عرض الـ CV على Google Drive](https://drive.google.com/file/d/1tsFAh_E2qMP1FzHO3a_T-bpTGFnT_sQ4/view?usp=sharing)`;
  } else {
    text =
      `🌐 *زيارة جديدة للموقع (New Visitor)* 🚀\n\n` +
      `👤 *شخص ما يتصفح موقعك الآن!*\n` +
      `📅 *الوقت:* \`${dateStr}\` (توقيت القاهرة)\n` +
      `💻 *الجهاز:* ${deviceType}\n` +
      `🌐 *الموقع:* [kamal-sroor.online](https://kamal-sroor.online)`;
  }

  // 1. Try local Next.js API route first
  try {
    const endpoint = type === "cv" ? "/api/notify-cv" : "/api/notify-visit";
    const res = await fetch(endpoint, { method: "POST" });
    if (res.ok) return;
  } catch (e) {
    // Continue to direct fetch for static HTML hosts like Hostinger
  }

  // 2. Direct Telegram API fallback (Works 100% on static hosts like Hostinger)
  try {
    const updatesRes = await fetch(
      `https://api.telegram.org/bot${botToken}/getUpdates`
    );
    const updatesData = await updatesRes.json();
    if (updatesData.ok && updatesData.result && updatesData.result.length > 0) {
      const lastMsg = updatesData.result[updatesData.result.length - 1];
      const chatId =
        lastMsg?.message?.chat?.id || lastMsg?.channel_post?.chat?.id;

      if (chatId) {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "Markdown",
            disable_web_page_preview: false,
          }),
        });
      }
    }
  } catch (err) {
    console.error("Direct Telegram notification error:", err);
  }
};
