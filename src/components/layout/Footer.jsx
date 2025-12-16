import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-white">GlobalVisa</h2>
          <p className="text-gray-400 mb-2">
            Simplifying your travel, work permits, and logistics services
            globally.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <MapPin className="w-4 h-4" />{" "}
            <span>123 Main St, Lagos, Nigeria</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Phone className="w-4 h-4" /> <span>+234 123 456 7890</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Mail className="w-4 h-4" /> <span>info@globalvisa.com</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/work-permits" className="hover:text-primary">
                Work Permits
              </Link>
            </li>
            <li>
              <Link to="/travel-services" className="hover:text-primary">
                Travel Services
              </Link>
            </li>
            <li>
              <Link to="/logistics" className="hover:text-primary">
                Logistics
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/consultation" className="hover:text-primary">
                Consultation
              </Link>
            </li>
            <li>
              <Link to="/credential-evaluation" className="hover:text-primary">
                Credential Evaluation
              </Link>
            </li>
            <li>
              <Link to="/payments" className="hover:text-primary">
                Payments
              </Link>
            </li>
            <li>
              <Link to="/track-shipment" className="hover:text-primary">
                Track Shipment
              </Link>
            </li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Stay Connected</h3>
          <div className="flex gap-4 mb-4">
            <a href="#" className="hover:text-primary">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-primary">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-primary">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Subscribe to newsletter"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:border-primary"
            />
            <button className="bg-primary text-white py-2 rounded hover:bg-primary/90">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} GlobalVisa. All rights reserved.
      </div>
    </footer>
  );
}
