import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/module1", label: "Battery", icon: "🔋" },
    { path: "/module2", label: "Range", icon: "🛣️" },
    { path: "/module3", label: "Adoption", icon: "📈" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg backdrop-blur-md bg-opacity-95 transition-all duration-300">
      <div className="container mx-auto px-6 md:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 group cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-darkGreen flex items-center justify-center text-white font-bold shadow-lg group-hover:shadow-xl transition-shadow">
              EV
            </div>
            <div>
              <div className="font-bold text-primary">EV Intelligence</div>
              <div className="text-xs text-gray-500">Analytics Dashboard</div>
            </div>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium flex items-center gap-2 ${
                  isActive(item.path)
                    ? "bg-primary text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-100 hover:text-primary"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`p-2 rounded-lg transition-all duration-300 text-lg ${
                  isActive(item.path)
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                title={item.label}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
