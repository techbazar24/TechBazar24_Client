import { useContext, useState } from "react";
import { FaArrowRight, FaBars, FaTimes, FaShoppingCart, FaHistory, FaUser } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Providers/AuthProviders";

const navLinkStyle = ({ isActive }) => ({
  fontWeight: isActive ? "700" : "500",
  color: "#0C9DCA",
  fontSize: "20px",
  borderBottom: isActive ? "3px solid #0C9DCA" : "none",
  paddingBottom: "4px",
  textDecoration: "none",
  backgroundColor: "rgba(0,0,0,0)"
});

const DropdownItem = ({ to, children, onClick }) => (
  <li>
    <NavLink
      to={to}
      className="flex items-center text-black dark:text-white font-medium hover:font-semibold hover:text-[#0C9DCA]"
      onClick={onClick}
    >
      <IoIosArrowForward className="mr-1" /> {children}
    </NavLink>
  </li>
);

const HoverIndicator = () => (
  <div className="absolute top-2 -left-4">
    <img
      src="https://i.ibb.co.com/CsYL6ByS/hover.png"
      className="h-7 dark:hidden"
      alt="hover indicator"
    />
    <img
      src="https://i.ibb.co.com/WwDyDQY/darkhover.png"
      className="h-7 hidden dark:block"
      alt="dark hover indicator"
    />
  </div>
);

const Navbar = () => {
  const { user, logOut, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredPath, setHoveredPath] = useState(null);

  const handleSignOut = () => {
    logOut()
      .then(() => {
        navigate("/", { replace: true });
        console.log("Sign Out!!!");
        window.location.reload();
      })
      .catch(console.error);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleLinkHover = (path) => setHoveredPath(path);
  const handleLinkLeave = () => setHoveredPath(null);

  const servicesItems = [
    { to: "/services/custom-software", text: "Custom Software Development" },
    { to: "/services/mobile-app", text: "Mobile App Development" },
    { to: "/services/ui-ux", text: "UI/UX Design" },
    { to: "/services/qa-testing", text: "Software QA and Testing" },
    { to: "/services/ai-ml", text: "Machine Learning and AI" },
    { to: "/services/digital", text: "Digital Marketing" },
    { to: "/services/creative-design", text: "Creative Design" },
    { to: "/services/it", text: "It Consultancy Service" }
  ];

  const expertiseItems = [
    { to: "/application-development", text: "Application Development" },
    { to: "/digital-transformation", text: "Digital Transformation" },
    { to: "/business-analysis", text: "Business Analysis" },
    { to: "/digital-product-design", text: "Digital Product Design" },
    { to: "/data-management", text: "Data Management" },
    { to: "/iot", text: "IoT (Internet of Things)" },
    { to: "/devops", text: "DevOps" },
    { to: "/it-support", text: "IT Support and Maintenance" }
  ];

  const commonLinks = [
    { to: "/", text: "Home", path: "home" },
    { to: "/products", text: "Products", path: "products" }
  ];

  const guestLinks = [
    { to: "/about", text: "About Us", path: "about" },
    { to: "/contact_us", text: "Contact Us", path: "contact" }
  ];

  const adminLinks = [
    { to: "/manages", text: "Managements", path: "manages" },
    { to: "/estimates", text: "Estimates", path: "estimates" },
    { to: "/requests", text: "Requests", path: "requests" },
    { to: "/settings", text: "Settings", path: "settings" }
  ];

  const userLinks = [
    
    { to: "/cart", text: "Cart", path: "cart", icon:null},
    { to: "/orders", text: "Order History", path: "orders", icon:null},
    { to: "/profile", text: "Profile", path: "profile", icon:null }
  ];

  const loginLink = { to: "/login-techbazar-rifat", text: "Login", path: "login" };

  const renderDesktopNavItem = (item) => (
    <li
      key={item.to}
      onMouseEnter={() => handleLinkHover(item.path)}
      onMouseLeave={handleLinkLeave}
      className="relative"
    >
      <NavLink to={item.to} style={navLinkStyle}>
        {item.icon && <span className="mr-1">{item.icon}</span>}
        {item.text}
        {hoveredPath === item.path && <HoverIndicator />}
      </NavLink>
    </li>
  );

  const renderDesktopDropdown = (title, items, path) => (
    <li
      key={title}
      onMouseEnter={() => {
        setActiveDropdown(title);
        handleLinkHover(path);
      }}
      onMouseLeave={() => {
        setActiveDropdown(null);
        handleLinkLeave();
      }}
      className="relative"
    >
      <NavLink
        to={`/${path.toLowerCase()}`}
        style={navLinkStyle}
        className="flex items-center"
      >
        {title}
        <span className="text-[30px]"><MdOutlineArrowDropDown /></span>
        {hoveredPath === path && <HoverIndicator />}
      </NavLink>

      {activeDropdown === title && (
        <div className="fixed left-0 top-[72px] w-screen bg-gradient-to-r from-[#e3f5ffcf] to-[#bbe6fdb1] dark:from-[#1a2e3a] dark:to-[#0e1a23] text-black dark:text-white shadow-2xl z-50">
          <div className="max-w-7xl mx-auto flex justify-center items-start px-4 py-8">
            <div className="w-1/2 bg-transparent">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-4 text-base">
                {items.map((item) => (
                  <DropdownItem key={item.to} to={item.to}>
                    {item.text}
                  </DropdownItem>
                ))}
              </ul>
            </div>
            <div className="w-1/2 pl-6">
              <h2 className="text-4xl font-semibold text-[#0C9DCA] mb-6">Our {title}</h2>
              <p className="text-lg text-black dark:text-white leading-relaxed">
                As a software company, we are committed to excellence, innovation and customer satisfaction by providing cutting-edge solutions that drive growth, efficiency and innovation.
              </p>
              <div className="mt-6">
                <button className="flex items-center justify-center font-bold gap-2 text-black dark:text-white hover:text-[#0C9DCA]">
                  Read More<FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </li>
  );

  const renderMobileDropdown = (title, items) => (
    <li key={title}>
      <div
        className="flex items-center justify-between py-2 text-[#0C9DCA] text-lg font-medium cursor-pointer"
        onClick={() => toggleDropdown(title)}
      >
        <span>{title}</span>
        <MdOutlineArrowDropDown className={`text-2xl transition-transform ${activeDropdown === title ? "transform rotate-180" : ""}`} />
      </div>
      {activeDropdown === title && (
        <ul className="pl-4 space-y-3 mt-2">
          {items.map((item) => (
            <DropdownItem
              key={item.to}
              to={item.to}
              onClick={toggleMobileMenu}
            >
              {item.text}
            </DropdownItem>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <div className="relative z-50">
      {/* Navbar */}
      <div className="navbar bg-transparent text-[#0C9DCA] px-4 md:px-10">
        <div className="flex-1">
          <img
            src="https://i.ibb.co.com/8ggGwHPk/logo.png"
            className="h-16 sm:h-20 dark:hidden"
            alt="Company Logo"
          />
          <img
            src="https://i.ibb.co.com/fhLBtH4/darklogo.png"
            className="h-16 sm:h-20 hidden dark:block"
            alt="Company Logo Dark"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-none">
          <ul className="menu gap-6 menu-horizontal text-[20px] px-1">
            {commonLinks.map(renderDesktopNavItem)}

            {!user && (
              <>
                {guestLinks.map(renderDesktopNavItem)}
                {renderDesktopDropdown("Services", servicesItems, "service")}
                {renderDesktopDropdown("Expertise", expertiseItems, "expertise")}
                {renderDesktopNavItem(loginLink)}
              </>
            )}

            {user && !isAdmin && (
              <>
                {userLinks.map(renderDesktopNavItem)}
                <div className="flex items-center gap-3">
                  <button className="text-xl font-medium" onClick={handleSignOut}>
                    <img
                      src="https://i.ibb.co.com/QvKkDNNH/logout-10976188.png"
                      alt="Logout"
                      className="rounded-full h-10 w-10"
                    />
                  </button>
                </div>
              </>
            )}

            {isAdmin && (
              <>
                {adminLinks.map(renderDesktopNavItem)}
                <div className="flex items-center gap-3">
                  <button className="text-xl font-medium" onClick={handleSignOut}>
                    <img
                      src="https://i.ibb.co.com/QvKkDNNH/logout-10976188.png"
                      alt="Logout"
                      className="rounded-full h-10 w-10"
                    />
                  </button>
                </div>
              </>
            )}
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="text-[#0C9DCA] focus:outline-none"
          >
            {mobileMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-white dark:bg-gray-800 z-40 overflow-y-auto">
          <div className="px-4 py-2">
            <ul className="space-y-4">
              {commonLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="block py-2 text-[#0C9DCA] text-lg font-medium"
                    onClick={toggleMobileMenu}
                  >
                    {item.text}
                  </NavLink>
                </li>
              ))}

              {!user ? (
                <>
                  {guestLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className="block py-2 text-[#0C9DCA] text-lg font-medium"
                        onClick={toggleMobileMenu}
                      >
                        {item.text}
                      </NavLink>
                    </li>
                  ))}
                  {renderMobileDropdown("Services", servicesItems)}
                  {renderMobileDropdown("Expertise", expertiseItems)}
                  <li>
                    <NavLink
                      to={loginLink.to}
                      className="block py-2 text-[#0C9DCA] text-lg font-medium"
                      onClick={toggleMobileMenu}
                    >
                      {loginLink.text}
                    </NavLink>
                  </li>
                </>
              ) : user && !isAdmin ? (
                <>
                  {userLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className="flex items-center py-2 text-[#0C9DCA] text-lg font-medium"
                        onClick={toggleMobileMenu}
                      >
                        {item.icon && <span className="mr-2">{item.icon}</span>}
                        {item.text}
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => {
                        handleSignOut();
                        toggleMobileMenu();
                      }}
                      className="flex items-center gap-2 py-2 text-[#0C9DCA] text-lg font-medium"
                    >
                      <img
                        src="https://i.ibb.co.com/QvKkDNNH/logout-10976188.png"
                        alt="Logout"
                        className="w-6 h-6"
                      />
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  {adminLinks.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className="block py-2 text-[#0C9DCA] text-lg font-medium"
                        onClick={toggleMobileMenu}
                      >
                        {item.text}
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => {
                        handleSignOut();
                        toggleMobileMenu();
                      }}
                      className="flex items-center gap-2 py-2 text-[#0C9DCA] text-lg font-medium"
                    >
                      <img
                        src="https://i.ibb.co.com/QvKkDNNH/logout-10976188.png"
                        alt="Logout"
                        className="w-6 h-6"
                      />
                      Logout
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;