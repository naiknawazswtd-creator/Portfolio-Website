import { memo } from "react";
import { IoIosHeart } from "react-icons/io";
import { FaArrowCircleRight } from "react-icons/fa";

const About = () => {
  return (
    <div>
      <div
        name="About"
        className="max-w-screen-2xl container mx-auto px-4 sm:px-8 md:px-12 lg:px-20 my-10 md:my-16"
      >
        {/* Introduction section */}
        <h1 className="font-bold text-3xl mb-5">About Me</h1>
        <p className=" ml-4 font-semibold">
          My name is <span className="font-bold">Naik Nawaz</span>. I am from
          Pakistan and currently pursuing a{" "}
          <span className="text-green-400 font-bold">
            BS in Computer Science
          </span>{" "}
          at the{" "}
          <span className="text-green-400 font-bold">
            Government College of Management Sciences
          </span>
          . I am passionate about technology and enjoy learning new programming
          languages and software development skills. I am hardworking,
          responsible, and always eager to improve my knowledge. I have a strong
          interest in web development and problem-solving, and I enjoy working
          on projects that help me gain practical experience. My goal is to
          become a skilled software developer and build a successful career in
          the IT industry.
        </p>
        <br />
        {/* Education & Traning Section */}
        <h2 className="flex text-green-500 items-center gap-2 text-xl font-bold">
          <FaArrowCircleRight />
          Education & Training
        </h2>
        <br />
        <p className="ml-4 font-semibold">
          <ul>
            <li className="flex items-center gap-2 text-xl font-bold">
              <IoIosHeart className="text-red-500" />
              Bachelor of Science (BS) in Computer Science
            </li>
          </ul>
          {/* <br /> */}
          <p>
            Government College of Management Sciences No:1 Dera Ismail Khan
          </p>{" "}
          <br />
          <ul>
            <li className="flex items-center gap-2 text-xl font-bold">
              <IoIosHeart className="text-red-500" />
              Diploma in Information Technology (DIT)
            </li>
          </ul>{" "}
          Board of Technical Education (BTE), Peshawar. <br /> <br />
          <ul>
            <li className="flex items-center gap-2 text-xl font-bold">
              <IoIosHeart className="text-red-500" />
              Intermediate (FSc)
            </li>
          </ul>{" "}
          Board of Intermediate and Secondary Education (BISE), Dera Ismail
          Khan. <br />
          <br />
          <ul>
            <li className="flex items-center gap-2 text-xl font-bold">
              <IoIosHeart className="text-red-500" />
              Secondary School Certificate (SSC){" "}
            </li>
          </ul>
          Federal Board of Intermediate & Secondary Education (FISE), Islamabad.
        </p>

        <br />
        {/* Experience & Practice Section */}
        <h2 className="flex text-green-500 items-center gap-2 text-xl font-bold">
          <FaArrowCircleRight />
          Education & Training
        </h2>

        <p className="ml-12 font-semibold">
          Developed responsive web applications using{" "}
          <span className="font-bold">
            HTML, CSS, JavaScript, React.js, and Tailwind CSS
          </span>{" "}
          as part of academic and personal projects. <br />
          Built and customized user interfaces with a focus on responsive and
          user-friendly design. <br />
          Worked with <span className="font-bold">Git and GitHub</span> for
          version control and project management. <br /> Gained hands-on
          experience with{" "}
          <span className="font-bold">C++, Python, and SQL</span> through
          coursework and practical assignments. <br /> Continuously practice
          problem-solving and programming by working on personal coding projects
          and learning new technologies.
        </p>
        <br />
        {/* professional Experience */}
        <h2 className="flex text-green-500 items-center gap-2 text-xl font-bold">
          <FaArrowCircleRight />
          Education & Training
        </h2>

        <span className="font-semibold font-mono mt-10 ml-6">
          Student Developer
        </span>
        <p className="font-semibold ml-6">
          Government College of Management Sciences
        </p>
        <h4 className="font-stretch-semi-condensed ml-8">Present</h4>
        <p className="ml-12">
          Developed responsive web applications using HTML, CSS, JavaScript,
          React.js, and Tailwind CSS. <br />
          Built user-friendly and mobile-responsive interfaces for academic and
          personal projects. <br />
          Worked with Git and GitHub for version control and project management.{" "}
          <br />
          Applied programming concepts to solve real-world problems through
          coursework and self-learning. <br />
          Continuously improved technical skills by building projects and
          learning modern web development technologies.
        </p>
        <br />
        {/* Achievement & Award */}
        <h2 className="flex text-green-500 items-center gap-2 text-xl font-bold">
          <FaArrowCircleRight />
          Education & Training
        </h2>

        <p className="ml-12">
          Successfully completed multiple academic web development projects
          using HTML, CSS, JavaScript, React.js, and Tailwind CSS. <br />{" "}
          Completed the Diploma in Information Technology (DIT) from the Board
          of Technical Education (BTE), Peshawar. <br /> Consistently
          demonstrated dedication to learning new programming technologies and
          software development skills. <br /> Actively participated in academic
          projects and practical programming assignments.
        </p>
        <br />
        {/* Mission Statement */}
        <h2 className="flex text-green-500 items-center gap-2 text-xl font-bold">
          <FaArrowCircleRight />
          Education & Training
        </h2>

        <p className="ml-12">
          My mission is to continuously develop my technical skills, embrace new
          technologies, and create innovative software solutions that solve
          real-world problems. I am committed to lifelong learning, professional
          growth, and contributing to the success of organizations through
          dedication, creativity, and teamwork while making a positive impact in
          the field of technology.
        </p>
      </div>
      <hr />
    </div>
  );
};

export default memo(About);
