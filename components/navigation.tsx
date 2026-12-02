"use client";

import clsx from "clsx";
import { MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const REGISTER_URL = "https://register.mediapulse.hyperjump.tech";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    // Set initial scroll state after hydration
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "sticky top-0 w-full transition-all duration-300 h-20 bg-white z-50",
        isScrolled || isMobileMenuOpen
          ? "bg-white shadow-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 xl:px-0">
        <div className="flex items-center">
          <span
            className={clsx(
              "text-xl font-bold transition-colors duration-300",
              isScrolled || isMobileMenuOpen ? "text-[#16A772]" : "text-white",
            )}
          >
            <Link href="https://www.hyperjump.tech">
              <Image
                src="/logo.svg"
                alt="MediaPulse"
                width={100}
                height={100}
                className="w-40 h-auto"
              />
            </Link>
          </span>
        </div>
        <div className="hidden items-center gap-x-8 md:flex">
          <a
            href="https://www.hyperjump.tech"
            className={clsx(
              "text-lg font-medium transition-colors duration-300",
              isScrolled || isMobileMenuOpen
                ? "text-gray-700 hover:text-[#16A772]"
                : "text-gray-700 hover:text-[#16A772]",
            )}
          >
            About us
          </a>
          <a
            href="#how-it-works"
            className={clsx(
              "text-lg font-medium transition-colors duration-300",
              isScrolled || isMobileMenuOpen
                ? "text-gray-700 hover:text-[#16A772]"
                : "text-gray-700 hover:text-[#16A772]",
            )}
          >
            How it works
          </a>
          <a
            href="#key-features"
            className={clsx(
              "text-lg font-medium transition-colors duration-300",
              isScrolled || isMobileMenuOpen
                ? "text-gray-700 hover:text-[#16A772]"
                : "text-gray-700 hover:text-[#16A772]",
            )}
          >
            Key features
          </a>
        </div>
        <div className="flex items-center gap-4">
          <Button
            asChild
            className="hidden md:flex cursor-pointer rounded-lg bg-[#16A772] hover:bg-teal-700 text-white"
          >
            <a href={REGISTER_URL}>Get Started</a>
          </Button>
          <button
            className={clsx(
              "md:hidden p-2",
              isScrolled || isMobileMenuOpen
                ? "text-[#16A772]"
                : "text-[#16A772]",
            )}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <XIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="px-6 py-4 space-y-4">
            <a
              href="https://www.hyperjump.tech"
              className="block text-sm font-medium text-gray-700 hover:text-[#16A772]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About us
            </a>
            <a
              href="#how-it-works"
              className="block text-sm font-medium text-gray-700 hover:text-[#16A772]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              How it works
            </a>
            <a
              href="#key-features"
              className="block text-sm font-medium text-gray-700 hover:text-[#16A772]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Key features
            </a>
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-[#16A772] hover:bg-teal-700 text-white"
            >
              <a
                href={REGISTER_URL}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
