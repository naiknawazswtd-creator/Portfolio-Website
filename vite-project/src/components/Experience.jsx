import { memo } from "react";
// import MongoDB from "../assets/images/mangoDB.png";
// import Express from "../assets/images/expressjs.png";
// import Reactjs from "../assets/images/reactjs.png";
// import Nodejs from "../assets/images/nodejs.png";
import Python from "../assets/images/python.png";
import CSS from "../assets/images/css.png";
// import HTML from "../assets/images/html.png";
import bootstrap from "../assets/images/bootstrap.png";
import jquery from "../assets/images/jquery.png";
import php from "../assets/images/php.jpg";

const Experience = () => {
  const cardItems = [
    // { id: 1, logo: MongoDB, name: "MongoDB" },
    // { id: 2, logo: Express, name: "Express" },
    // { id: 3, logo: Reactjs, name: "React js" },
    // { id: 4, logo: Nodejs, name: "Node js" },
    { id: 5, logo: Python, name: "Python" },
    { id: 6, logo: CSS, name: "CSS" },
    // { id: 7, logo: HTML, name: "HTML" },
    { id: 8, logo: bootstrap, name: "Bootstrap" },
    { id: 9, logo: jquery, name: "jQuery" },
    { id: 9, logo: php, name: "php" },
  ];

  return (
    <div
      name="Experience"
      className="max-w-screen-2xl container mx-auto px-4 sm:px-8 md:px-20 mt-10"
    >
      <div>
        <h1 className="font-bold text-2xl sm:text-3xl mb-5 ml-3">Experience</h1>
        <p className="font-bold ml-4">
          I have more than 2 years of experience in below technologies.
        </p>

        {/* card section */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-3">
          {cardItems.map(({ id, logo, name }) => (
            <div
              className="w-36 shadow-lg ml-8  rounded-full p-3 cursor-pointer hover:scale-105 duration-300 overflow-hidden flex flex-col items-center justify-center"
              key={id}
            >
              <img
                src={logo}
                className="w-20 h-20 object-contain rounded-full shadow-lg mx-auto"
                alt={name}
              />
              <div className="flex-1">
                <div className="px-2 font-bold text-xl mb-2 text-center">
                  {name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <br />
      <hr />
    </div>
  );
};

export default memo(Experience);
