import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid grid-cols-4 gap-14">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold">
              Instant
              <span className="text-orange-500">Portfolio</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Create stunning AI-powered portfolios within minutes.
              Showcase your work, skills, and experience with beautiful
              customizable templates.
            </p>

            <button className="mt-6 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 transition">
              Get Started
            </button>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/pricing"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Resources
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/login"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/privacy-policy"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Connect With Us
            </h3>

            <div className="flex gap-5 text-2xl">

              <a href="#">
                <FaGithub className="hover:text-orange-500 transition" />
              </a>

              <a href="#">
                <FaLinkedin className="hover:text-orange-500 transition" />
              </a>

              <a href="#">
                <FaTwitter className="hover:text-orange-500 transition" />
              </a>

              <a href="#">
                <FaInstagram className="hover:text-orange-500 transition" />
              </a>

            </div>

            <div className="mt-6 space-y-2 text-gray-400">
              <p>support@instantportfolio.ai</p>
              <p>+91 98765 43210</p>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex justify-between items-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} Instant Portfolio. All rights reserved.
          </p>

          <p className="text-gray-500">
            Built with ❤️ using React, Redux & NestJS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;