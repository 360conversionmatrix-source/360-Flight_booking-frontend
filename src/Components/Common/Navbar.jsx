import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Why Us", href: "#Why" },
    { name: "About Us", href: "#About" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#F4F7F9] px-6 py-4 md:px-12 flex items-center justify-between shadow-sm">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-40 h-16 md:w-56 md:h-24 object-contain"
        />
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex text-lg list-none items-center space-x-6">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="px-3 py-2 text-[#2c3e50] transition-all duration-300 hover:text-[#0685B1]"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Action Buttons & Mobile Toggle */}
      <div className="flex items-center space-x-4 md:space-x-8">
        {/* Deal button */}
        <div className="relative hidden sm:inline-block">
          <span className="absolute inset-0 m-auto w-42 h-14 rounded-full bg-[#0685B1] animate-ping" />
          <button className="relative flex rounded-full items-center gap-3 bg-[#0685B1] cursor-pointer hover:bg-[#066483] text-white font-semibold px-6 py-3 shadow-md transition duration-300 animate-[heartbeat_1.5s_ease-in-out_infinite]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 1.5a9 9 0 00-9 9v3a3 3 0 003 3h1.5v-6H6a7.5 7.5 0 0115 0h-1.5v6H18a3 3 0 003-3v-3a9 9 0 00-9-9z"
              />
            </svg>
            <span className="flex flex-col text-left">
              <span className="text-sm">Call us 24/7 for Support</span>
              <span className="text-lg font-bold">+1 (888) XXXX-XXX</span>
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16m-7 6h7"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 flex flex-col p-6 space-y-4 md:hidden z-50 shadow-xl rounded-b-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 font-medium hover:text-blue-600"
            >
              {link.name}
            </a>
          ))}
          <hr className="border-slate-100" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;