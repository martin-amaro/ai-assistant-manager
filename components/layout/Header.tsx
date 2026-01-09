import React from 'react'

export const Header = () => {
  return (
    <header className="font-mono w-full bg-white border-b border-b-[#ededed]">
      <div className="mx-auto w-full px-4 sm:px-6 md:px-0 md:max-w-5xl">
        <div className="flex items-center justify-between py-4">
          <div className="text-xl font-bold">IA Manager</div>
          <nav className="space-x-4">
            <a
              href="https://www.github.com/martin-amaro/ai-assistant-manager"
              target="_blank"
              className="text-gray-700 hover:text-gray-900"
            >
              Source
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
