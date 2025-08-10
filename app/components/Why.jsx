"use client";
import { useState } from "react";

export default function WhyChooseUs() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    {
      id: 1,
      title: "Eye Tracking AI",
      subtitle: "99.2% detection accuracy",
      topImage: "/on hover1.jpeg",
      bottomImage: "/person-using-ar-technology-their-daily-occupation.jpg",
      description: "Advanced computer vision monitors your eyes in real-time, detecting drowsiness with unparalleled precision."
    },
    {
      id: 2,
      title: "Smart Autopilot",
      subtitle: "Intelligent lane assistance",
      topImage: "/onhover2.jpeg",
      bottomImage: "/modern-car-futuristic-road.jpg",
      description: "Seamless AI takeover when drowsiness is detected, featuring smart obstacle detection and lane management."
    },
    {
      id: 3,
      title: "Voice Alerts",
      subtitle: "Instant safety warnings",
      topImage: "/onhover3.jpeg",
      bottomImage: "/view-three-dimensional-car.jpg",
      description: "Natural language alerts with bilingual support to keep you informed about driving mode changes."
    },
    {
      id: 4,
      title: "Safety Analytics",
      subtitle: "Advanced insights & reports",
      topImage: "/onhover4.jpeg",
      bottomImage: "/supercar-mountain-road.jpg",
      description: "Real-time scoring and driver behavior analysis to help improve your driving safety over time."
    }
  ];

  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      {/* Header Section */}
      <div className="text-center mb-12 sm:mb-14 md:mb-16">
        <div className="inline-block mb-4"></div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
          Why Choose Smart Drive AI?
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
          Experience the future of road safety with our AI-powered driving assistant
          that revolutionizes how drivers stay alert, safe, and protected on the road.
        </p>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto">
        {/* Main Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 h-auto lg:h-[600px] xl:h-[700px] 2xl:h-[800px]">
          {/* Left Column - Main Feature */}
          <div className="lg:col-span-2 flex flex-col gap-6 sm:gap-8 md:gap-10">
            {/* Top Large Image - Hover to reveal bottom image */}
            <div 
              className="flex-1 min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative w-full h-full group">
                {/* Bottom Image (Hidden initially, revealed on hover) */}
                <img
                  src={features[0].bottomImage}
                  alt={features[0].title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    hoveredIndex === 0 ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                  }`}
                />
                
                {/* Top Image (Visible initially, hidden on hover) */}
                <img
                  src={features[0].topImage}
                  alt={features[0].title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    hoveredIndex === 0 ? 'opacity-0 scale-100' : 'opacity-100 scale-100'
                  }`}
                />
                
                {/* Overlay with text */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 ${
                  hoveredIndex === 0 ? 'opacity-100' : 'opacity-0'
                }`} style={{zIndex: 10}}>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                      {features[0].title}
                    </h3>
                    <p className="text-lg sm:text-xl text-blue-200 mb-3 font-medium">
                      {features[0].subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-md">
                      {features[0].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row with 2 Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 flex-1">
              {/* Bottom Left Image */}
              <div 
                className="min-h-[250px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-0 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(1)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative w-full h-full group">
                  {/* Bottom Image (Hidden initially, revealed on hover) */}
                  <img
                    src={features[1].bottomImage}
                    alt={features[1].title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      hoveredIndex === 1 ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                    }`}
                  />
                  
                  {/* Top Image (Visible initially, hidden on hover) */}
                  <img
                    src={features[1].topImage}
                    alt={features[1].title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      hoveredIndex === 1 ? 'opacity-0 scale-100' : 'opacity-100 scale-100'
                    }`}
                  />
                  
                  {/* Overlay with text */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 ${
                    hoveredIndex === 1 ? 'opacity-100' : 'opacity-0'
                  }`} style={{zIndex: 10}}>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                      <h3 className="text-xl sm:text-2xl font-bold mb-2 drop-shadow-lg">
                        {features[1].title}
                      </h3>
                      <p className="text-base sm:text-lg text-green-200 mb-2 font-medium">
                        {features[1].subtitle}
                      </p>
                      <p className="text-sm text-gray-200 leading-relaxed">
                        {features[1].description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Right Image */}
              <div 
                className="min-h-[250px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-0 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(2)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative w-full h-full group">
                  {/* Bottom Image (Hidden initially, revealed on hover) */}
                  <img
                    src={features[2].bottomImage}
                    alt={features[2].title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      hoveredIndex === 2 ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                    }`}
                  />
                  
                  {/* Top Image (Visible initially, hidden on hover) */}
                  <img
                    src={features[2].topImage}
                    alt={features[2].title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      hoveredIndex === 2 ? 'opacity-0 scale-100' : 'opacity-100 scale-100'
                    }`}
                  />
                  
                  {/* Overlay with text */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 ${
                    hoveredIndex === 2 ? 'opacity-100' : 'opacity-0'
                  }`} style={{zIndex: 10}}>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                      <h3 className="text-xl sm:text-2xl font-bold mb-2 drop-shadow-lg">
                        {features[2].title}
                      </h3>
                      <p className="text-base sm:text-lg text-purple-200 mb-2 font-medium">
                        {features[2].subtitle}
                      </p>
                      <p className="text-sm text-gray-200 leading-relaxed">
                        {features[2].description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Side Image - Hover to reveal bottom image */}
          <div 
            className="lg:col-span-1 min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500 cursor-pointer"
            onMouseEnter={() => setHoveredIndex(3)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="relative w-full h-full group">
              {/* Bottom Image (Hidden initially, revealed on hover) */}
              <img
                src={features[3].bottomImage}
                alt={features[3].title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                  hoveredIndex === 3 ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                }`}
              />
              
              {/* Top Image (Visible initially, hidden on hover) */}
              <img
                src={features[3].topImage}
                alt={features[3].title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                  hoveredIndex === 3 ? 'opacity-0 scale-100' : 'opacity-100 scale-100'
                }`}
              />
              
              {/* Overlay with text */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 ${
                hoveredIndex === 3 ? 'opacity-100' : 'opacity-0'
              }`} style={{zIndex: 10}}>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 drop-shadow-lg">
                    {features[3].title}
                  </h3>
                  <p className="text-base sm:text-lg text-orange-200 mb-2 font-medium">
                    {features[3].subtitle}
                  </p>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {features[3].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
