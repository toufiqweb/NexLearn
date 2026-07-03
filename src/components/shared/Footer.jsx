import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              <span className="text-indigo-500">Nex</span>Learn
            </h2>

            <p className="mt-4 text-gray-400">
              Smart study room booking platform for students,
              researchers, and library users.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Explore
            </h3>

            <div className="space-y-3">
              <Link href="/">Home</Link>
              <br />
              <Link href="/rooms">Rooms</Link>
              <br />
              <Link href="/add-room">Add Room</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Support
            </h3>

            <div className="space-y-3">
              <p>help@nexlearn.com</p>
              <p>+1 234 567 890</p>
              <p>24/7 Customer Support</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a href="#">
                <FaFacebook />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                < FaInstagram/>
              </a>

              {/* X Logo */}
              <a href="#">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.4 22H3.3l7.3-8.4L1 2h6.3l4.4 5.8L18.9 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-gray-500">
          © 2026 NexLearn. All rights reserved.
        </div>
      </div>
    </footer>
  );
}