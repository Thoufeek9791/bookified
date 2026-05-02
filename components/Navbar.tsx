"use client";

import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  // Debug: Log pathname to verify it's working
  console.log("Current pathname:", pathname);

  return (
    <nav className="w-full max-w-[1440px] mx-auto flex flex-row justify-between items-center px-5 sm:px-10 lg:px-[100px] h-[74px] shrink-0">
      {/* Logo Area */}
      <Link href="/" className="flex shrink-0">
        <Image
          src="/images/logo.png"
          alt="Talk to Book Logo"
          width={188}
          height={26}
          className="w-[140px] sm:w-[188px] h-auto object-contain"
          priority
        />
      </Link>
      
      {/* Desktop Nav Links & Profile */}
      <div className="hidden md:flex flex-row items-center gap-5 lg:gap-[30px]">
        <Link 
          href="/" 
          className={`nav-link-base ${pathname === '/' ? 'nav-link-active' : 'text-[#000000] hover:opacity-80'} transition-opacity`}
        >
          Library
        </Link>
        <Link 
          href="/add" 
          className={`nav-link-base ${pathname === '/add' ? 'nav-link-active' : 'text-[#000000] hover:opacity-80'} transition-opacity`}
        >
          Add New
        </Link>
        
        {/* Clerk Auth Buttons */}
        {!isSignedIn ? (
          <>
            <SignInButton>
              <button className="px-3 lg:px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton>
              <button className="px-3 lg:px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium">
                Sign Up
              </button>
            </SignUpButton>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <UserButton />
            {user?.firstName && (
              <Link href={'/subscription'} className="nav-user-name">
                {user.firstName}
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex md:hidden items-center gap-3">
        {isSignedIn && <UserButton />}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6 text-[#212A3B]" />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-[74px] left-0 right-0 bg-white shadow-lg border-t border-gray-200 md:hidden z-50">
          <div className="flex flex-col p-5 gap-4">
            <Link 
              href="/" 
              className={`nav-link-base ${pathname === '/' ? 'nav-link-active' : 'text-[#000000]'} py-2`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Library
            </Link>
            <Link 
              href="/add" 
              className={`nav-link-base ${pathname === '/add' ? 'nav-link-active' : 'text-[#000000]'} py-2`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Add New
            </Link>
            
            {!isSignedIn && (
              <div className="flex flex-col gap-3 pt-3 border-t border-gray-200">
                <SignInButton>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium">
                    Sign Up
                  </button>
                </SignUpButton>
              </div>
            )}
            
            {isSignedIn && user?.firstName && (
              <Link 
                href={'/subscription'} 
                className="py-2 font-medium text-[#212A3B] border-t border-gray-200 pt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                {user.firstName}'s Account
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
