import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, Link } from "react-router-dom"; // ✅ import Link
import logo from "../assets/img/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [desktopSubmenu, setDesktopSubmenu] = useState(null);

  const location = useLocation(); // ✅ current URL path

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    {
      name: "Services",
      submenu: [
        { name: "Loans", href: "/loans" },
        { name: "Deposits", href: "/deposits" },
        { name: "Other Services", href: "/other-services" },
      ],
    },
    {
      name: "Branches",
      submenu: [
        { name: "Head Office", href: "/branch/head-office" },
        { name: "San Pablo", href: "/branch/san-pablo" },
        { name: "Ibaan", href: "/branch/ibaan" },
        { name: "Mataas na Kahoy", href: "/branch/mkahoy" },
        { name: "Rosario", href: "/branch/rosario" },
        { name: "San Juan", href: "/branch/san-juan" },
      ],
    },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-[#0c4b21] text-white sticky top-0 z-50">
      <div className="max-w-[90%] mx-auto lg:max-w-[95%] px-4 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {menuItems.map((item, idx) => {
              const isActive =
                location.pathname === item.href ||
                (item.submenu &&
                  item.submenu.some((sub) => location.pathname === sub.href));

              return (
                <div
                  key={idx}
                  className="relative"
                  onMouseEnter={() => setDesktopSubmenu(item.name)}
                  onMouseLeave={() => setDesktopSubmenu(null)}
                >
                  {item.name === "Contact" ? (
                    <Link
                      to={item.href}
                      className={`px-4 py-2 rounded-md font-semibold transition ${
                        isActive
                          ? "bg-white text-[#0c4b21]"
                          : "bg-[#116f30] text-white hover:bg-gray-400"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <Link
                      to={item.href || "#"}
                      className={`hover:text-gray-200 ${
                        isActive ? "border-b-2 border-white font-semibold" : ""
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Desktop Submenu */}
                  {item.submenu && (
                    <AnimatePresence>
                      {desktopSubmenu === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="absolute left-0 top-full mt-1 w-40 bg-white text-[#0c4b21] shadow-lg z-50"
                        >
                          {item.submenu.map((sub, subIdx) => {
                            const isSubActive = location.pathname === sub.href;
                            return (
                              <Link
                                key={subIdx}
                                to={sub.href}
                                className={`block px-4 py-2 hover:bg-green-700 hover:text-white transition ${
                                  isSubActive
                                    ? "bg-green-700 text-white font-semibold"
                                    : ""
                                }`}
                              >
                                {sub.name}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#0c4b21] px-4 pt-2 pb-3 space-y-1"
          >
            {menuItems.map((item, idx) => {
              const isActive =
                location.pathname === item.href ||
                (item.submenu &&
                  item.submenu.some((sub) => location.pathname === sub.href));

              return (
                <div key={idx}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileSubmenu(
                            mobileSubmenu === item.name ? null : item.name
                          )
                        }
                        className={`w-full text-left flex justify-between items-center py-2 ${
                          isActive ? "font-bold underline" : ""
                        }`}
                      >
                        {item.name}
                        <span className="ml-2 transform">
                          {mobileSubmenu === item.name ? "▲" : "▼"}
                        </span>
                      </button>
                      {mobileSubmenu === item.name && (
                        <div className="pl-4 mt-1 space-y-1">
                          {item.submenu.map((sub, subIdx) => {
                            const isSubActive = location.pathname === sub.href;
                            return (
                              <Link
                                key={subIdx}
                                to={sub.href}
                                className={`block py-1 hover:text-gray-200 ${
                                  isSubActive
                                    ? "text-white font-semibold underline"
                                    : ""
                                }`}
                                onClick={() => setIsOpen(false)} // close after click
                              >
                                {sub.name}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      className={`block py-2 hover:text-gray-200 ${
                        isActive ? "font-bold underline" : ""
                      }`}
                      onClick={() => setIsOpen(false)} // close after click
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
