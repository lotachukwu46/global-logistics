import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

/* ===== DROPDOWN DATA (NO LOGISTICS HERE) ===== */
const dropdowns = {
  "Travel Services": [
    { name: "Flights", href: "/travel-services/flights" },
    { name: "Hotels", href: "/travel-services/hotels" },
    { name: "Visa Assistance", href: "/travel-services/visa-assistance" },
    { name: "Documentation", href: "/documentation" },
  ],
  "Work Permits": [
    { name: "Overview", href: "/work-permits" },
    {
      name: "Schengen Work Permits",
      href: "/work-permits/schengen",
      children: [
        { name: "Germany", href: "/work-permits/schengen/germany" },
        { name: "Netherlands", href: "/work-permits/schengen/netherlands" },
        { name: "France", href: "/work-permits/schengen/france" },
        { name: "Italy", href: "/work-permits/schengen/italy" },
        { name: "Poland", href: "/work-permits/schengen/poland" },
      ],
    },
    { name: "Canada LMIA", href: "/work-permits/canada-lmia" },
    {
      name: "Germany Opportunity Card",
      href: "/work-permits/germany-opportunity",
    },
    { name: "USA NCLEX", href: "/work-permits/usa-nclex" },
  ],
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  /* ===== ANIMATIONS ===== */
  const dropdownAnim = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-10 rounded-lg" />
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" label="Home" active={isActive("/")} />
          <NavLink to="/about" label="About Us" active={isActive("/about")} />

          {/* DROPDOWNS */}
          {Object.keys(dropdowns).map((section) => (
            <div
              key={section}
              className="relative"
              onMouseEnter={() => setActiveDropdown(section)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary">
                {section}
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {activeDropdown === section && (
                  <motion.div
                    variants={dropdownAnim}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="absolute top-full left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg"
                  >
                    {dropdowns[section].map((item) => (
                      <div key={item.name} className="relative group">
                        <Link
                          to={item.href}
                          className="flex justify-between items-center px-4 py-2 hover:bg-gray-100"
                        >
                          {item.name}
                          {item.children && <ChevronDown className="w-3 h-3" />}
                        </Link>

                        {item.children && (
                          <div className="absolute left-full top-0 w-64 bg-white border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                className="block px-4 py-2 hover:bg-gray-100"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* LOGISTICS — SINGLE LINK */}
          <NavLink
            to="/logistics"
            label="Logistics"
            active={isActive("/logistics")}
          />

          <NavLink
            to="/credential-evaluation"
            label="Credential Evaluation"
            active={isActive("/credential-evaluation")}
          />
          <NavLink
            to="/consultation"
            label="Consultation"
            active={isActive("/consultation")}
          />
          <NavLink
            to="/payments"
            label="Payments"
            active={isActive("/payments")}
          />
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden border-t bg-white overflow-hidden"
          >
            <div className="px-4 py-3 space-y-2">
              <MobileLink to="/" label="Home" close={setMobileOpen} />
              <MobileLink to="/about" label="About Us" close={setMobileOpen} />

              {/* MOBILE ACCORDIONS */}
              {Object.keys(dropdowns).map((section) => (
                <div key={section} className="border-b pb-2">
                  <button
                    className="w-full flex justify-between items-center font-semibold py-2"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === section ? null : section
                      )
                    }
                  >
                    {section}
                    <ChevronDown
                      className={`transition ${
                        mobileSection === section ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileSection === section && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-4 space-y-1"
                      >
                        {dropdowns[section].map((item) =>
                          item.children ? (
                            <div key={item.name}>
                              <p className="font-medium">{item.name}</p>
                              {item.children.map((sub) => (
                                <MobileLink
                                  key={sub.name}
                                  to={sub.href}
                                  label={sub.name}
                                  close={setMobileOpen}
                                  indent
                                />
                              ))}
                            </div>
                          ) : (
                            <MobileLink
                              key={item.name}
                              to={item.href}
                              label={item.name}
                              close={setMobileOpen}
                              indent
                            />
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* LOGISTICS — MOBILE */}
              <MobileLink
                to="/logistics"
                label="Logistics"
                close={setMobileOpen}
              />

              <MobileLink
                to="/credential-evaluation"
                label="Credential Evaluation"
                close={setMobileOpen}
              />
              <MobileLink
                to="/consultation"
                label="Consultation"
                close={setMobileOpen}
              />
              <MobileLink
                to="/payments"
                label="Payments"
                close={setMobileOpen}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ===== SMALL COMPONENTS ===== */

function NavLink({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`text-sm font-medium ${
        active ? "text-primary" : "text-gray-700"
      } hover:text-primary`}
    >
      {label}
    </Link>
  );
}

function MobileLink({ to, label, close, indent }) {
  return (
    <Link
      to={to}
      onClick={() => close(false)}
      className={`block py-1 ${indent ? "pl-4 text-sm" : "font-medium"}`}
    >
      {label}
    </Link>
  );
}
