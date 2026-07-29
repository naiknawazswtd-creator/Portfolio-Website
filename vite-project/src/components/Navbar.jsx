import { memo, useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";
import NaikImage from "../assets/images/Naik.jpeg";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const navitems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Portfolio" },
    { id: 4, text: "Experience" },
    { id: 5, text: "Contact" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-screen-2xl container mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <img
              src={NaikImage}
              alt="logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg sm:text-2xl font-bold">
                Naik
                <span className="text-blue-500 text-lg sm:text-2xl">Nawaz</span>
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 font-bold">
                Web Developer
              </p>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="font-bold">
            {/* Desktop Navbar */}
            <ul className="hidden md:flex space-x-8">
              {navitems.map(({ id, text }) => (
                <li
                  key={id}
                  className="cursor-pointer hover:text-blue-500 duration-200"
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Toggle Icon */}
            <div
              onClick={() => setMenu(!menu)}
              className="md:hidden text-2xl cursor-pointer"
            >
              {menu ? <IoCloseSharp size={24} /> : <AiOutlineMenu size={24} />}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar Overlay */}
      {menu && (
        <div className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white ">
          <ul className="flex flex-col items-center justify-center h-full font-bold space-y-6 text-lg">
            {navitems.map(({ id, text }) => (
              <li
                key={id}
                onClick={() => setMenu(false)}
                className="cursor-pointer hover:text-blue-500 duration-200"
              >
                <Link
                  onClick={() => setMenu(!menu)}
                  to={text}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  activeClass="active"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default memo(Navbar);
