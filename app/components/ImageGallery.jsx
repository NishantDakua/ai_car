"use client";
import { useState } from 'react';
import Image from 'next/image';

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      src: "/futuristic-supercar.jpg",
      alt: "Futuristic Supercar",
      title: "Futuristic Supercar",
      description: "Cutting-edge automotive design meets AI technology"
    },
    {
      src: "/modern-car-futuristic-road.jpg",
      alt: "Modern Car on Futuristic Road",
      title: "Future of Transportation",
      description: "AI-powered vehicles navigating the roads of tomorrow"
    },
    {
      src: "/view-three-dimensional-car.jpg",
      alt: "3D Car Visualization",
      title: "3D Car Technology",
      description: "Advanced visualization and modeling capabilities"
    },
    {
      src: "/supercar-mountain-road.jpg",
      alt: "Supercar on Mountain Road",
      title: "Mountain Adventure",
      description: "Performance meets precision on challenging terrain"
    },
    {
      src: "/modern-car-futuristic-road (1).jpg",
      alt: "Modern Car Technology",
      title: "Advanced Technology",
      description: "Next-generation automotive innovation"
    },
    {
      src: "/person-using-ar-technology-their-daily-occupation.jpg",
      alt: "AR Technology in Daily Life",
      title: "AR Integration",
      description: "Augmented reality enhancing everyday experiences"
    }
  ];

  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
            Technology Showcase
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            Explore our cutting-edge AI technology and futuristic automotive innovations that are transforming the future of driving.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-lg sm:text-xl font-bold mb-2">{image.title}</h3>
                <p className="text-sm sm:text-base opacity-90">{image.description}</p>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 transition-all duration-500 rounded-2xl" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="inline-flex items-center space-x-2 text-gray-600 bg-white px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg border border-gray-200">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full border-2 border-white"></div>
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full border-2 border-white"></div>
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-500 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-sm sm:text-base font-medium">Experience the future of driving technology</span>
          </div>
        </div>
      </div>

      {/* Modal for Full-Size Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden">
            <button
              className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition-colors duration-200"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="relative h-[70vh] w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-contain"
              />
            </div>
            
            <div className="p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
              <p className="text-gray-600">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
