import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            MCAIDE Logistics
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Professional visa assistance, work permits, travel support, and
            logistics services handled with accuracy and compliance.
          </p>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+233 200 994 893</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>mcaidelogistics@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/consultation" className="hover:text-white">
                Consultation
              </Link>
            </li>
            <li>
              <Link to="/payments" className="hover:text-white">
                Payments
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/work-permits" className="hover:text-white">
                Work Permits
              </Link>
            </li>
            <li>
              <Link to="/travel-services/flights" className="hover:text-white">
                Travel Services
              </Link>
            </li>
            <li>
              <Link to="/credential-evaluation" className="hover:text-white">
                Credential Evaluation
              </Link>
            </li>
            <li>
              <Link to="/logistics" className="hover:text-white">
                Logistics
              </Link>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Connect</h3>

          <div className="flex gap-4 mb-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <Facebook />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <Instagram />
            </a>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            For enquiries, consultations, or document reviews, contact us
            directly via phone or email.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} MCAIDE Logistics. All rights reserved.
      </div>
    </footer>
  );
}
