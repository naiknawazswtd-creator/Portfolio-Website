import { memo } from "react";

const Contact = () => {
  return (
    <>
      <div
        name="Contact"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
      >
        <h1 className="font-bold text-3xl mb-3 ml-3">Contact me</h1>
        <span>please fill out the form below to contact me</span>
        <div className="justify-items-center flex flex-col items-center mt-5">
          <form
            action="https://app.forminit.com/forms/ccbhhzmhff6"
            method="POST"
            className="bg-slate-200 w-96 px-8 py-6 rounded-xl"
          >
            <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700 font-semibold">
                FullName
              </label>
              <input
                className="bg-white shadow appearance-none border rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="text"
                placeholder="Enter Your Full Name"
                id="fullname"
                name="name"
                required
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700 font-semibold">
                Email Address
              </label>
              <input
                className="bg-white shadow appearance-none border rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="email"
                placeholder="Enter Your Email Address"
                id="email"
                name="email"
                required
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700 font-semibold">
                Message
              </label>
              <textarea
                className="shadow appearance-none border rounded-lg py-2 px-3 bg-white leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter your Query"
                id="message"
                name="message"
                rows="4"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-black text-white px-3 py-2 rounded-xl hover:bg-slate-700 duration-300"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default memo(Contact);
