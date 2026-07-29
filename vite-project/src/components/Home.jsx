import { memo } from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";

import { IoLogoHtml5 } from "react-icons/io5";
import { IoLogoCss3 } from "react-icons/io";
import { FaBootstrap } from "react-icons/fa";
import { AiOutlineJavaScript } from "react-icons/ai";
import { DiJqueryLogo } from "react-icons/di";
import { FaReact } from "react-icons/fa";
import NaikImage from "../assets/images/Naik.jpeg";

// import { ReactTyped } from "react-typed";

const Home = () => {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 sm:px-8 md:px-12 lg:px-20 my-10 md:my-20"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start">
          {/* Text content */}
          <div className="w-full md:w-1/2 mt-8 md:mt-24 space-y-2 order-2 md:order-1 text-center md:text-left">
            <span className="text-lg sm:text-xl font-bold">
              Welcome In My Feed!
            </span>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-1 sm:gap-2 text-xl sm:text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              <span className="text-red-700 font-bold">Developer.</span>
              {/* <ReactTyped
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop
              /> */}
            </div>
            <br />
            <p className="text-sm md:text-base text-justify">
              Hi, I'm Naik Nawaz, a passionate Web Developer who enjoys building
              modern, responsive, and user-friendly websites. I specialize in
              creating clean, functional, and visually appealing web
              applications using the latest web technologies. <br /> My technical
              skills include HTML, CSS, JavaScript, React.js, Tailwind CSS,
              Bootstrap, Node.js, Express.js, and MySQL. I enjoy turning ideas
              into real-world projects and continuously improving my skills by
              learning new technologies and best practices.
            </p>
            <br />
            {/* social media icon reference */}
            <div className="flex flex-col items-center sm:flex-row sm:justify-between sm:items-start gap-6 sm:gap-4">
              <div>
                <h1 className="font-bold text-center text-xl sm:text-2xl border-b-2">
                  Available On
                </h1>
                <ul className="flex flex-row flex-wrap justify-center gap-4 mt-4 text-xl sm:text-2xl cursor-pointer">
                  <li>
                    <a href="https://www.facebook.com/login/" target="_blank">
                      <FaSquareFacebook />
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://www.linkedin.com/in/naik-nawaz-40a133384?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                      target="_blank"
                    >
                      <FaLinkedin />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/naik74745?igsh=MXg1Y3h3M2U0OGZwMw=="
                      target="_blank"
                    >
                      <FaInstagram />
                    </a>
                  </li>
                  <li>
                    <FaTiktok />
                  </li>
                  <li>
                    <a
                      href="https://youtube.com/@naik-g7y?si=9-l9UMCqYqLjfGig"
                      target="_blank"
                    >
                      <IoLogoYoutube />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Currently working on Section */}
              <div>
                <h1 className="font-bold text-xl sm:text-2xl border-b-2 text-center sm:text-left">
                  Currently Working On
                </h1>
                <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-4 mt-4 text-xl sm:text-2xl cursor-pointer">
                  <IoLogoHtml5 className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  <IoLogoCss3 className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  <FaBootstrap className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  <AiOutlineJavaScript className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  <DiJqueryLogo className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  <FaReact className="text-lg sm:text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-20 order-1 md:order-2">
            <img
              src={NaikImage}
              alt="image"
              className="rounded-full object-cover w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
            />
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};

export default memo(Home);
