export async function onRequestPost(context) {
  try {
    const { email, message } = await context.request.json();

    if (!email || !message || message.trim().length < 20) {
      return new Response(
        JSON.stringify({ error: 'Please provide a valid email and a message of at least 20 characters.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const token = context.env.TELEGRAM_BOT_TOKEN;
    const chatId = context.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return new Response(
        JSON.stringify({ error: 'Telegram bot is not configured on the server.' }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const text = `📩 New Portfolio Message\n\nFrom: ${email.trim()}\n\nMessage:\n${message.trim()}`;

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    if (!tgRes.ok) {
      return new Response(
        JSON.stringify({ error: 'Failed to deliver message to Telegram.' }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid request.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
