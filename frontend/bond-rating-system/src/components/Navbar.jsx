import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image src="/assets/logo.png" alt="Logo" width={40} height={40} />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-800 hover:text-blue-700 font-semibold">Home</Link>
            <Link href="/about" className="text-gray-800 hover:text-blue-700 font-semibold">About</Link>
            <Link href="/contact" className="text-gray-800 hover:text-blue-700 font-semibold">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 space-y-2 px-2 pb-3">
            <Link href="/" className="block text-gray-800 hover:text-blue-700 font-semibold">Home</Link>
            <Link href="/about" className="block text-gray-800 hover:text-blue-700 font-semibold">About</Link>
            <Link href="/contact" className="block text-gray-800 hover:text-blue-700 font-semibold">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
