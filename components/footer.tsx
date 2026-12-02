import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0a0f1e] px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center space-y-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start">
            {/* Logo/Brand */}
            <h3 className="text-2xl font-bold text-white">MediaPulse</h3>

            {/* Navigation Links */}
            <nav className="flex flex-col md:gap-y-4 font-bold">
              <p className="text-lg text-white pb-2">Quick Links</p>
              <Link
                href="https://www.hyperjump.tech"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                About us
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                How it works
              </Link>
              <Link
                href="#key-features"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Key features
              </Link>
            </nav>
            <div className="flex flex-col items-start space-y-6 md:items-start">
              <Link href="https://www.hyperjump.tech">
                <Image
                  src="/hyperjump-logo.png"
                  alt="Hyperjump Logo"
                  width={116}
                  height={19}
                  className="h-5 w-auto"
                />
              </Link>
              <p className="text-sm text-[#C4C4C4]">
                PT Artha Rajamas Mandiri (Hyperjump) is an open-source-first
                company providing engineering excellence service. We aim to
                build and commercialize open-source tools to help companies
                streamline, simplify, and secure the most important aspects of
                its modern DevOps practices.
              </p>
            </div>
          </div>
          {/* Copyright */}
          <p className="text-sm text-gray-500">
            Copyright © 2025. MediaPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
