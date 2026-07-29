import { memo } from "react";
import MangoDB from "../assets/images/mangoDB.png";
import Express from "../assets/images/expressjs.png";
import Reactjs from "../assets/images/reactjs.png";
import Nodejs from "../assets/images/nodejs.png";
import Python from "../assets/images/python.png";
import CSS from "../assets/images/css.png";
// import html from "../assets/images/html.png";
import bootstrap from "../assets/images/bootstrap.png";
import jquery from "../assets/images/jquery.png";

const Portfolio = () => {
  const carditems = [
    { id: 1, logo: MangoDB, name: "MangoDB" },
    { id: 2, logo: Express, name: "Express" },
    { id: 3, logo: Reactjs, name: "React js" },
    { id: 4, logo: Nodejs, name: "Node js" },
    { id: 5, logo: Python, name: "python" },
    { id: 6, logo: CSS, name: "CSS" },
    // { id: 7, logo: html, name: "HTML" },
    { id: 8, logo: bootstrap, name: "Bootstrap" },
    { id: 9, logo: jquery, name: "jQuery" },
  ];

  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl container mx-auto px-4 sm:px-8 md:px-20 mt-10"
    >
      <div>
        <h1 className="font-bold text-2xl sm:text-3xl mb-5">Portfolio</h1>
        <span className="underline font-semibold">Featured Projects</span>

        {/* card section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-5 shadow-lg">
          {carditems.map(({ id, logo, name }) => (
            <div
              className="w-full h-80 border-2 rounded-lg shadow-lg p-3 cursor-pointer hover:scale-105 duration-300 overflow-hidden flex flex-col"
              key={id}
            >
              <img
                src={logo}
                className="w-20 h-20 object-contain rounded-full border-2 mx-auto"
                alt={name}
              />
              <div className="flex-1">
                <div className="px-2 font-bold text-xl mb-2 text-center">
                  {name}
                </div>
                <p className="px-2 text-gray-700 text-sm  font-bold mt-10 text-center mb-2">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
              <div className="flex justify-around py-1 px-2 space-x-3">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded border border-black">
                  Video
                </button>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded border border-blue-700">
                  Source Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <br />
      <br />
      <hr />
    </div>
  );
};

export default memo(Portfolio);
