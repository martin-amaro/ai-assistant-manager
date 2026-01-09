import React from 'react'

export const Header = () => {
  return (
    <div className="w-full bg-white border-b border-b-[#ededed]">
      <div className="mx-auto w-4/5">
        <div className="flex items-center justify-between py-4">
          <div className="text-xl font-bold">IA Manager</div>
          <nav className="space-x-4">
            <a href="#" className="text-gray-700 hover:text-gray-900">Home</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">About</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Contact</a>
          </nav>
        </div>
      </div>
    </div>
  )
}
