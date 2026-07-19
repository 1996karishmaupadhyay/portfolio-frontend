import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
    { name: "Feedbacks", path: "/feedbacks" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <h1 className="text-2xl font-bold tracking-tight">
            Instant
            <span className="text-orange-600">Portfolio</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-10">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative text-[16px] font-medium transition duration-300
                 ${
                   isActive
                     ? "text-orange-600"
                     : "text-gray-700 hover:text-black"
                 }
                 after:absolute after:left-0 after:-bottom-2
                 after:h-[2px] after:bg-orange-600
                 after:w-0 hover:after:w-full
                 after:transition-all after:duration-300`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-5">
          <Link
            to="/login"
            className="px-4 py-2 rounded-tr-full rounded-l-full bg-orange-600 text-white font-medium  hover:bg-white hover:text-orange-500 border-2 border-orange-500 transition duration-300" >
            Login
          </Link>

          <Link
            to="/register"
            className="px-4 py-2 rounded-bl-full rounded-r-full bg-orange-600 text-white font-medium hover:bg-white hover:text-orange-500 border-2 border-orange-500 transition duration-300">
            Get Started
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Header;