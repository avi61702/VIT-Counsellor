import { CheckCircle, XCircle } from "lucide-react";

const Info = () => {
  const howItWorksPoints = [
    "Once you sign up, you're added to a private group with a certified counsellor and a peer mentor.",
    "Our counsellors hold weekend sessions focused on emotional well-being, academic clarity, and goal setting.",
    "Your peer mentor regularly checks in, tracks your progress, shares helpful resources, and assists with any concerns.",
    "While support isn't 24/7, your mentor ensures you're never stuck for long and always moving forward with guidance."
  ];

  const whoItsForPoints = [
    "Students from 1st year onwards who feel overwhelmed, anxious, or unsure how to navigate college life.",
    "Learners stuck in confusion — juggling studies, expectations, and personal growth without clear direction.",
    "Placement-focused students looking for structured guidance, honest feedback, and support to stay on track."
  ];

  // const whatItsNotPoints = [
  //   "Not a course",
  //   "Not recorded videos",
  //   "Not vague or generic \"mentorship\""
  // ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1E988A]/90 via-white to-white px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h1 className="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight mb-4 sm:mb-6 text-[#121313]">
            College can feel overwhelming when you're figuring it all out alone.
          </h1>
          <p className="text-base sm:text-md md:text-lg lg:text-xl leading-relaxed max-w-5xl mx-auto text-gray-700">
           We connect you with certified counsellors and experienced mentors — in small, supportive groups — to guide your journey, provide clarity, and help you stay mentally and academically strong.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* How It Works */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#1E988A] rounded-full"></div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                How It Works:
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {howItWorksPoints.map((point, index) => (
                <div key={index} className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#1E988A] flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-base lg:text-lg text-black leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Who It's For */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#1E988A] rounded-full"></div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                Who It's For:
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {whoItsForPoints.map((point, index) => (
                <div key={index} className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#1E988A] flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-base lg:text-lg text-black leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What It's Not */}
        {/* <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
              <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#1E988A] rounded-full"></div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black text-center">
                What It's Not:
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
              {whatItsNotPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-2 sm:gap-3">
                  <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#1E988A] flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="text-sm sm:text-base lg:text-lg font-semibold text-black sm:text-center">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Info;
