import { useState } from "react";
import { NavLink } from "react-router-dom";

// Internal nav configuration (avoid exporting non-component values from component file for fast refresh friendliness)
const navItems: Array<{ to: string; label: string }> = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
  { to: "/about", label: "About" },
];

/**
 * Navbar component
 * - Semantic structure: <header><nav><ul><li><a/></li></ul></nav></header>
 * - Accessible mobile disclosure: button controls region via aria-controls/aria-expanded
 * - Skip link preserved outside visual flow for keyboard users
 * - Active link styling relies on NavLink isActive state
 */
export function Navbar() {
  const [open, setOpen] = useState(false);

  const linkBase =
    "relative flex px-3 py-2 rounded-md text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors";
  const linkInactive =
    "text-gray-700 hover:text-blue-600 hover:bg-blue-50/60 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5";
  const linkActive =
    "text-blue-700 dark:text-blue-300 bg-blue-50/70 dark:bg-blue-500/10";

  const mobilePanelId = "primary-navigation";

  const renderLink = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        [linkBase, isActive ? linkActive : linkInactive].join(" ")
      }
      aria-label={label}
      onClick={() => setOpen(false)}
    >
      {label}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/70 dark:border-gray-700/60 bg-white/75 dark:bg-gray-900/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 shadow-sm">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Skip to Content
      </a>
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand / Logo area */}
          <NavLink
            to="/"
            className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white flex items-center gap-2 select-none"
          >
            <span className="inline-block bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 bg-clip-text text-transparent">
              Om Lounge
            </span>
          </NavLink>
          {/* Desktop nav */}
          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-2">
              {navItems.map((item) => (
                <li key={item.to} className="relative group">
                  {renderLink(item.to, item.label)}
                </li>
              ))}
            </ul>
          </nav>
          {/* Mobile toggle */}
          {/* Hamburger strictly mobile (hidden >= md) */}
          <div className="md:hidden">
            <button
              aria-expanded={open}
              aria-controls={mobilePanelId}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 transition-colors"
            >
              <span className="sr-only">Toggle navigation menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                {open ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile disclosure panel */}
        <nav
          id={mobilePanelId}
          aria-label="Primary"
          className={`md:hidden pb-4 origin-top transition-all duration-200 ease-out ${
            open
              ? "opacity-100 scale-y-100"
              : "opacity-0 scale-y-75 pointer-events-none"
          }`}
        >
          <ul className="space-y-1 rounded-lg border border-gray-200/70 dark:border-gray-700/60 bg-white/90 dark:bg-gray-800/80 p-2 shadow-sm backdrop-blur-sm">
            {navItems.map((item) => (
              <li key={item.to}>{renderLink(item.to, item.label)}</li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
