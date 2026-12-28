import { useState } from 'react';
import { FaPaperPlane, FaTelegramPlane } from 'react-icons/fa';

function ContactSect() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedMessage = message.trim();

    if (trimmedMessage.length < 20) {
      setStatus({
        type: 'error',
        text: 'Please enter at least 20 characters in your message.',
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), message: trimmedMessage }),
      });

      if (res.ok) {
        setStatus({
          type: 'success',
          text: 'Message sent to Telegram! I will get back to you soon.',
        });
        setEmail('');
        setMessage('');
        return;
      }

      // Fallback if running locally without Cloudflare Pages Function or bot env vars
      const encoded = encodeURIComponent(
        `Hi Makara,\n\nFrom: ${email.trim()}\n\n${trimmedMessage}`
      );
      window.open(`https://t.me/+85512573854?text=${encoded}`, '_blank', 'noopener,noreferrer');
      setStatus({
        type: 'success',
        text: 'Opened Telegram with your pre-filled message.',
      });
    } catch {
      const encoded = encodeURIComponent(
        `Hi Makara,\n\nFrom: ${email.trim()}\n\n${trimmedMessage}`
      );
      window.open(`https://t.me/+85512573854?text=${encoded}`, '_blank', 'noopener,noreferrer');
      setStatus({
        type: 'success',
        text: 'Opened Telegram with your pre-filled message.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="CONTACT" className="container max-w-2xl mx-auto px-4 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-2">
        Contact Me
      </h2>
      <p className="text-xs sm:text-sm text-gray-300 text-center mb-6">
        Feel free to reach out directly at{' '}
        <a
          href="mailto:makarakara79@gmail.com"
          className="text-blue-300 underline hover:text-blue-200"
        >
          makarakara79@gmail.com
        </a>{' '}
        or send a message below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3.5"
      >
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          className="w-full rounded-xl border border-white/15 bg-white/95 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your message (min. 20 characters)"
          rows={6}
          minLength={20}
          required
          className="w-full rounded-xl border border-white/15 bg-white/95 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y"
        />

        {status.type !== 'idle' && (
          <p
            className={`text-xs font-medium ${
              status.type === 'error' ? 'text-red-300' : 'text-emerald-300'
            }`}
          >
            {status.text}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex items-center gap-2 rounded-full bg-white text-gray-900 hover:bg-gray-200 disabled:opacity-60 px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-md transition-colors"
          >
            <FaPaperPlane className="w-3.5 h-3.5 text-gray-900" aria-hidden="true" />
            {isSending ? 'Sending...' : 'Submit'}
          </button>

          <a
            href="https://t.me/+85512573854"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-blue-200"
          >
            <FaTelegramPlane className="w-3.5 h-3.5" aria-hidden="true" />
            Chat on Telegram (+855 12 573 854)
          </a>
        </div>
      </form>
    </section>
  );
}

export default ContactSect;
