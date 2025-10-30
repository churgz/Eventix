import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Inline SVG Icons (no external deps)
const cn = (...classes) => classes.filter(Boolean).join(" ");

const Icon = ({ d, className, stroke = "currentColor", fill = "none" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={fill}
    stroke={stroke}
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-5 w-5", className)}
    aria-hidden="true"
  >
    {Array.isArray(d)
      ? d.map((p, i) => <path key={i} d={p} />)
      : <path d={d} />}
  </svg>
);

const TicketIcon = (props) => (
  <Icon {...props} d="M3 10a2 2 0 0 1 2-2h2a2 2 0 1 0 0-4h10a2 2 0 0 1 2 2v2a2 2 0 1 0 0 4v2a2 2 0 0 1-2 2H7a2 2 0 1 0 0 4H5a2 2 0 0 1-2-2v-2a2 2 0 1 0 0-4z" />
);
const SearchIcon = (props) => (
  <Icon {...props} d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
);
const UserIcon = (props) => (
  <Icon {...props} d={["M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z","M20 22a8 8 0 1 0-16 0"]} />
);
const CartIcon = (props) => (
  <Icon {...props} d={["M6 6h15l-1.5 9H8z","M6 6L5 3H3","M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z","M18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"]} />
);
const HelpIcon = (props) => (
  <Icon {...props} d={["M9.09 9a3 3 0 1 1 5.82 1c0 2-3 2.5-3 4","M12 17h.01"]} />
);
const GlobeIcon = (props) => (
  <Icon {...props} d={["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z","M2 12h20","M12 2c3 3 3 17 0 20","M12 2c-3 3-3 17 0 20"]} />
);
const CurrencyIcon = (props) => (
  <Icon {...props} d={["M12 3v18","M7 6h6a3 3 0 0 1 0 6H9","M9 15h6a3 3 0 0 1 0 6H7"]} />
);
const ChevronDown = (props) => (
  <Icon {...props} d="M6 9l6 6 6-6" />
);

function Dropdown({ label, icon, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {icon}
        <span className="hidden sm:inline">{label}</span>
        <ChevronDown className="h-4 w-4 text-gray-500" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow-lg focus:outline-none">
          {children}
        </div>
      )}
    </div>
  );
}

function Navbar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("USD");
  const [showSearch, setShowSearch] = useState(false);
  const inputRef = useRef(null);

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/events?query=${encodeURIComponent(q)}`);
  };

  useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showSearch]);

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className="px-2 py-1 text-sm font-medium text-gray-700 hover:text-blue-600 hover:underline"
    >
      {children}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-4">
          {/* Primary Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/">Events</NavLink>
            <span className="text-gray-300">|</span>
            <NavLink to="/mybookings">My Bookings</NavLink>
            <span className="text-gray-300">|</span>
            <NavLink to="/favorites">Favorites</NavLink>
            <span className="text-gray-300">|</span>
            <NavLink to="/admin">Admin Dashboard</NavLink>
            <span className="text-gray-300">|</span>
            <NavLink to="/login">Log In / Sign Up</NavLink>
          </div>

          <div className="flex-1" />

          {/* Actions */}
          <div className="ml-2 flex items-center gap-2">
            {/* Search toggle */}
            <button
              type="button"
              onClick={() => setShowSearch((s) => !s)}
              aria-label="Toggle search"
              aria-expanded={showSearch}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              title="Search"
            >
              <SearchIcon className="h-5 w-5" />
              <span className="hidden sm:inline">Search</span>
            </button>
            {/* Language */}
            <Dropdown label={language} icon={<GlobeIcon className="h-5 w-5 text-gray-700" />}> 
              <div className="py-1 text-sm">
                {["English","Español","Français","Deutsch"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100 text-left",
                      lang === language && "bg-gray-50 text-blue-700"
                    )}
                  >
                    <GlobeIcon className="h-4 w-4 text-gray-500" />
                    {lang}
                  </button>
                ))}
              </div>
            </Dropdown>

            {/* Currency */}
            <Dropdown label={currency} icon={<CurrencyIcon className="h-5 w-5 text-gray-700" />}> 
              <div className="py-1 text-sm">
                {["USD","EUR","GBP","HUF","QAR","AED","TND"].map((cur) => (
                  <button
                    key={cur}
                    onClick={() => setCurrency(cur)}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100 text-left",
                      cur === currency && "bg-gray-50 text-blue-700"
                    )}
                  >
                    <CurrencyIcon className="h-4 w-4 text-gray-500" />
                    {cur}
                  </button>
                ))}
              </div>
            </Dropdown>

            {/* Help / Support */}
            <Dropdown label="Help" icon={<HelpIcon className="h-5 w-5 text-gray-700" />}> 
              <div className="py-1 text-sm">
                <Link to="/support" className="block px-3 py-2 hover:bg-gray-100">Support Center</Link>
                <Link to="/support/contact" className="block px-3 py-2 hover:bg-gray-100">Contact Us</Link>
                <Link to="/support/faq" className="block px-3 py-2 hover:bg-gray-100">FAQ</Link>
              </div>
            </Dropdown>

            {/* Cart / Checkout */}
            <Dropdown label="Cart" icon={<CartIcon className="h-5 w-5 text-gray-700" />}> 
              <div className="py-1 text-sm">
                <Link to="/cart" className="block px-3 py-2 hover:bg-gray-100">View Cart</Link>
                <Link to="/checkout" className="block px-3 py-2 hover:bg-gray-100">Checkout</Link>
              </div>
            </Dropdown>

            {/* (Auth link moved into primary nav) */}
          </div>
        </div>
      </div>

      {/* Dropdown Search Bar */}
      {showSearch && (
        <div className="absolute inset-x-0 top-full border-b border-gray-200 bg-white/95 backdrop-blur z-40">
          <form onSubmit={onSearch} className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setShowSearch(false);
                }}
                placeholder="Search events, artists, venues..."
                className="flex-1 rounded-l-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:z-10 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Search"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Search"
                title="Search"
              >
                <SearchIcon className="h-5 w-5" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
