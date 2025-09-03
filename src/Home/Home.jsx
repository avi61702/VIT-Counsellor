import React, { useState, useEffect } from "react";
import ScrollReveal from "../Components/ScrollReveal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Headset from "../assets/home/headset.png";
import Up from "../assets/home/up-stocks.png";
import Google from "../assets/home/google.png";
import User from "../assets/home/user.png";
import Rating from "../assets/home/star.png";

const userReviews = [
  {
    id: 1,
    name: "Siddharth Jain",
    role: "BTECH Final-year",
    review: [
      "I was overwhelmed with placement stress, but the counsellor I spoke to truly understood my concerns. They helped me regain focus and plan out my next steps. Honestly, this platform made a huge difference!",
    ],
  },
  {
    id: 2,
    name: "Affan Waseem",
    role: "BTECH Final-year",
    review: [
      "I didn’t think I needed counselling until I tried this website. The guidance was not just academic but also emotional. It felt like talking to a friend who knows what they’re doing!",
    ],
  },
  {
    id: 3,
    name: "Abhishek Kushwaha",
    role: "BTECH Final-year",
    review: [
      "The sessions here helped me manage college anxiety and set clear goals. I now feel more confident navigating both studies and life. Highly recommend it to every student.",
    ],
  },
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  useEffect(() => {
    const interval = setInterval(() => {
      handlenext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  function handleprev() {
    setDirection("left");
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? userReviews.length - 1 : prevIndex - 1
    );
  }

  function handlenext() {
    setDirection("right");
    setCurrentIndex((prevIndex) =>
      prevIndex === userReviews.length - 1 ? 0 : prevIndex + 1
    );
  }

  const currentUser = userReviews[currentIndex];
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    const navbar = document.querySelector("nav");

    if (element && navbar) {
      const navbarHeight = navbar.offsetHeight;
      const elementTop = element.getBoundingClientRect().top;
      const currentScroll = window.pageYOffset;
      const targetY = elementTop + currentScroll - navbarHeight;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-gradient-to-b from-teal-100 via-white to-white min-w-screen min-h-screen overflow-hidden">
      <section
        id="hero"
        className="relative bg-transparent text-slate-900 py-20 md:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-black opacity-0"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-slate-800">
              Get Guidance from{" "}
              <span className="text-[#1E988A]"> Certified Counsellors</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-slate-700">
              Get personalized mental wellness guidance from licensed professionals.
Whether you're facing stress, anxiety, or just need someone to talk to—we’re here for you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-evenly items-center">
              <button
                onClick={() => scrollToSection("booking")}
                className="bg-[#1E988A] text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-[#139e8c] transform hover:scale-105 transition-all duration-300 flex items-center cursor-pointer"
              >
                Book Free Session
              </button>
              <button
                onClick={() => scrollToSection("mentors")}
                className="bg-[#1976d2] text-white px-16 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#1976d2] border-2 border-[#1976d2] transition-all duration-300 cursor-pointer"
              >
                View Counsellors
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={200}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <img
                    src={User}
                    alt="Users"
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <div className="text-2xl font-bold text-slate-800">50+</div>
                <div className="text-base opacity-90 text-slate-600">
                  Students Helped
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <img src={Rating} alt="Star" className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-slate-800">4.0/5</div>
                <div className="text-base opacity-90 text-slate-600">
                  Average Rating
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={600}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <img src={Headset} alt="Support" className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-slate-800">24/7</div>
                <div className="text-base opacity-90 text-slate-600">
                  Support Available
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={800}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <img src={Up} alt="Support" className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-slate-800">90%</div>
                <div className="text-base opacity-90 text-slate-600">
                  Session Satisfaction
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={1000}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <img src={Google} alt="Support" className="h-8 w-auto" />
                </div>
                <div className="text-2xl font-bold text-slate-800">Feedback</div>
                <div className="text-base opacity-90 text-slate-600">
                  View Reviews
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200}>
            <div className="overflow-hidden py-2 flex flex-row items-center justify-center bg-white/90 rounded-3xl shadow-xl max-w-4xl mx-auto mt-6 md:mt-10 transition-all duration-700 border-8 border-gray-200">
              <button
                onClick={handleprev}
                className="group p-2 mx-1 sm:mx-2 flex-shrink-0 cursor-pointer z-10"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-7 w-7 text-slate-500" />
              </button>

              <div
                key={currentUser.id}
                className={`flex flex-col md:flex-row justify-center items-start bg-white rounded-2xl w-0 flex-grow px-4 sm:px-6 py-5 min-w-0 transition-all duration-700 ease-in-out ${
                  direction === "right"
                    ? "animate-slide-in-right"
                    : "animate-slide-in-left"
                } gap-6`}
              >
                <div className="flex flex-col items-start text-left min-w-[120px] sm:min-w-[150px]">
                  <h3 className="text-2xl font-bold text-slate-900 text-left w-full">
                    {currentUser.name}
                  </h3>
                  <p className="text-lg font-medium text-[#1E988A] text-left w-full">
                    {currentUser.role}
                  </p>
                </div>
                <div className="flex-1 relative w-full">
                  <span
                    className="absolute -left-4 -top-2 text-5xl text-slate-300 font-serif font-bold select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    &#8216;&#8216;
                  </span>
                  <div className="text-sm md:text-lg font-normal text-slate-700 italic text-left pl-8 pr-10">
                    {currentUser.review.join(" ")}
                  </div>
                  <span
                    className="absolute -right-1 -bottom-6 text-5xl text-slate-300 font-serif font-bold select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    &#8217;&#8217;
                  </span>
                </div>
              </div>

              <button
                onClick={handlenext}
                className="group p-2 mx-1 sm:mx-2 flex-shrink-0 cursor-pointer z-10"
                aria-label="Next review"
              >
                <ChevronRight className="h-7 w-7 text-slate-500" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
