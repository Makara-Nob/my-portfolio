function ContactSect() {
  return (
    <section id="CONTACT" className="container max-w-3xl mx-auto px-4 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-4 sm:mb-6">
        Contact
      </h2>

      <div className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm px-5 divide-y divide-white/10">
        <a
          href="mailto:makarakara79@gmail.com"
          className="flex items-center justify-between gap-4 py-3.5 hover:opacity-85 transition-opacity duration-150"
        >
          <span className="text-xs font-medium text-gray-300">Email</span>
          <span className="text-sm font-medium text-blue-300 text-right break-all">
            makarakara79@gmail.com
          </span>
        </a>

        <a
          href="tel:+855885716301"
          className="flex items-center justify-between gap-4 py-3.5 hover:opacity-85 transition-opacity duration-150"
        >
          <span className="text-xs font-medium text-gray-300">Phone</span>
          <span className="text-sm font-medium text-blue-300 text-right">
            (+855) 88 571 6301 / 12 573 854
          </span>
        </a>

        <div className="flex items-center justify-between gap-4 py-3.5">
          <span className="text-xs font-medium text-gray-300">Telegram</span>
          <div className="flex flex-wrap items-center justify-end gap-2 text-sm font-medium text-blue-300">
            <a
              href="https://t.me/+855885716301"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              +855 88 571 6301
            </a>
            <span className="text-gray-400">/</span>
            <a
              href="https://t.me/+85512573854"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              +855 12 573 854
            </a>
          </div>
        </div>

        <a
          href="https://github.com/Makara-Nob"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 py-3.5 hover:opacity-85 transition-opacity duration-150"
        >
          <span className="text-xs font-medium text-gray-300">GitHub</span>
          <span className="text-sm font-medium text-blue-300 text-right">
            github.com/Makara-Nob
          </span>
        </a>

        <a
          href="https://www.upwork.com/freelancers/~018438a0d09bcc7c49?mp_source=share"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 py-3.5 hover:opacity-85 transition-opacity duration-150"
        >
          <span className="text-xs font-medium text-gray-300">Upwork</span>
          <span className="text-sm font-medium text-blue-300 text-right">
            upwork.com/freelancers/Nob-Makara
          </span>
        </a>

        <div className="flex items-center justify-between gap-4 py-3.5">
          <span className="text-xs font-medium text-gray-300">Location</span>
          <span className="text-sm font-medium text-gray-100 text-right">
            Phnom Penh, Cambodia
          </span>
        </div>
      </div>
    </section>
  );
}

export default ContactSect;
