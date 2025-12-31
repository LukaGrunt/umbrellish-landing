'use client'

export default function Footer() {
  return (
    <footer className="relative border-t border-zinc-800 py-12 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and Copyright */}
          <div className="flex items-center gap-3">
            <div className="text-gray-400 text-sm">
              © 2025 Umbrellish. All rights reserved.
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="https://x.com/umbrellish"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-brand-orange transition-colors text-sm"
            >
              X (Twitter)
            </a>
            <a
              href="https://t.me/umbrellish_chat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-brand-orange transition-colors text-sm"
            >
              Telegram
            </a>
          </div>

          {/* Powered by */}
          <div className="text-gray-500 text-sm">
            Built on{' '}
            <span className="text-brand-orange font-medium">Sovryn</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
