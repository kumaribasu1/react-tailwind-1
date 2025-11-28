import { useState } from 'react';
import { FaGoogle, FaGithub, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <SiTailwindcss className="text-3xl text-blue-500" />
            <span className="text-xl font-bold text-blue-500">TailwindCSS</span>
          </div>

          <div className="hidden md:flex gap-6 items-center">
            <a href="#home" className="text-gray-700 hover:text-blue-500 transition">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-500 transition">Services</a>
            <a href="#features" className="text-gray-700 hover:text-blue-500 transition">Features</a>
            <a href="#faq" className="text-gray-700 hover:text-blue-500 transition">FAQ</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-500 transition">Contact</a>
          </div>

          <div className="hidden md:flex gap-3">
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">Sign Up</button>
            <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition">Login</button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full text-gray-700 hover:bg-gray-200 transition-shadow shadow-sm focus:outline-none"
            >
              <span className="text-2xl font-bold">{isOpen ? '✖' : '☰'}</span>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden px-5 pb-5 bg-white shadow-md space-y-3 mt-2 rounded-lg">
            <a href="#home" className="block text-gray-700 hover:text-blue-500">Home</a>
            <a href="#services" className="block text-gray-700 hover:text-blue-500">Services</a>
            <a href="#features" className="block text-gray-700 hover:text-blue-500">Features</a>
            <a href="#faq" className="block text-gray-700 hover:text-blue-500">FAQ</a>
            <a href="#contact" className="block text-gray-700 hover:text-blue-500">Contact</a>
            <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">Sign Up</button>
          </div>
        )}
      </nav>

      {/* Sign Up Form */}
      <div className="flex justify-center items-center">
        <div className="card w-[400px] m-5 p-6 rounded-md shadow-lg shadow-blue-200">
          <div className="card-header text-center">
            <h2 className="text-[20px] font-bold tracking-[2px] uppercase">Sign Up</h2>
            <span className="text-sm text-[#777] leading-none">Lorem ipsum dolor sit amet consectetur.</span>
          </div>

          <div className="card-body mt-5">
            <form action="">
              <div>
                <label className="font-sm font-light capitalize" htmlFor="email">User Email :</label>
                <input className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none" type="email" placeholder="Enter your email" />
              </div>

              <div className="mt-2">
                <label className="font-sm font-light capitalize" htmlFor="password">User Password :</label>
                <input className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none" type="Password" placeholder="Enter your password" />
              </div>

              <button className="bg-blue-400 mt-4 py-2 px-3 rounded cursor-pointer text-white w-[100%] hover:bg-transparent hover:outline-2 hover:outline-[#777] hover:text-[#000]">Sign Up</button>
              <p className="text-center py-2 text-sm text-[#777]">Already registered? <a href="#" className="text-blue-500">Login</a></p>

              <div className="icons flex justify-center gap-2 mt-2">
                <p className="text-sm text-[#777]">Sign With :</p>
                <button className="cursor-pointer"><FaGoogle /></button>
                <button className="cursor-pointer"><FaGithub /></button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-4 md:mt-6">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <SiTailwindcss className="text-2xl text-blue-500" />
              TailwindCSS
            </h2>
            <p className="text-gray-400">
              We build clean, responsive, and modern interfaces using Tailwind CSS and React.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-white"><FaFacebookF /></a>
              <a href="#" className="hover:text-white"><FaTwitter /></a>
              <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-white"><FaInstagram /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li><a className="cursor-pointer hover:text-blue-400 transition">Home</a></li>
              <li><a className="cursor-pointer hover:text-blue-400 transition">Services</a></li>
              <li><a className="cursor-pointer hover:text-blue-400 transition">Features</a></li>
              <li><a className="cursor-pointer hover:text-blue-400 transition">FAQ</a></li>
              <li><a className="cursor-pointer hover:text-blue-400 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
            <p className="text-gray-400">3015 Grand Ave, Coconut Grove, Merrick Way, FL 12345</p>
            <p className="text-gray-400 mt-1">Email: info@tailwindcss.com</p>
            <p className="text-gray-400 mt-1">Phone: +1 (234) 567-890</p>
          </div>

        </div>

        <div className="border-t border-gray-800 text-center py-4 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} TailwindCSS. All rights reserved.
        </div>
      </footer>
    </>
  )
}

export default App;
