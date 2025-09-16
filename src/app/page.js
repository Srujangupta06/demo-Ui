import Header from "@/components/Header";
import {
  FaArrowRightLong,
  FaBriefcase,
  FaBuilding,
  FaUsers,
  FaSearch,
  FaFileAlt,
  FaSearchengin,
} from "react-icons/fa6";
import { Poppins } from "next/font/google";

// Configure the font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <section
      className={`relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-orange-50 via-white to-yellow-50 ${poppins.className}`}
    >
      {/* Gradient Glow Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-orange-300/30 rounded-full blur-[150px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-yellow-300/30 rounded-full blur-[150px]" />
      </div>

      {/* Floating Icons with Angles */}
      <FaBriefcase className="absolute top-24 left-28 text-orange-400/40 text-5xl animate-bounce -rotate-12" />
      <FaBuilding className="absolute bottom-36 left-16 text-yellow-400/40 text-4xl animate-pulse rotate-6" />
      <FaUsers className="absolute top-28 right-36 text-orange-300/40 text-6xl animate-spin-slow rotate-3" />
      <FaBriefcase className="absolute bottom-24 right-28 text-yellow-500/40 text-5xl animate-bounce rotate-12" />
      <FaSearchengin className="absolute top-12 right-1/4 text-orange-400/40 text-4xl animate-pulse -rotate-6" />

      {/* Content */}
      <div className="relative text-center px-6 py-12 max-w-4xl">
        {/* Big Heading */}
        <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Find Your <span className="text-orange-500">Dream</span> Job
        </h1>

        {/* Sub Heading */}
        <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
          Accelerate your career with customized opportunities and leave your
          mark in the tech industry.
        </p>

        {/* Search Bar */}
        <div className="mt-10 mb-4 bg-white py-3 px-4 rounded-full w-full max-w-xl mx-auto flex items-center shadow-lg border border-gray-200">
          <input
            className="w-full px-3 bg-transparent outline-none text-gray-700 text-lg"
            placeholder="Search for Node.js Developer, 3+ years exp..."
          />
          <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition shadow-md">
            <FaArrowRightLong />
          </button>
        </div>
        <p class="text-gray-500 text-sm font-normal animate-pulse">
          💡 Experience AI Search with Voice Assistant.
        </p>
      </div>
    </section>
  );
}
