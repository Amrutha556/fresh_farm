import { useState } from "react";
import visionImage from "../assets/vision.jpg";
import placeImage from "../assets/poultry.jpg";
import leaderImage from "../assets/leadership.jpg";
import AnimateOnScroll from "./AnimateOnScroll";

const SummarySection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const sections = [
    {
      id: 0,
      title: "Our Vision",
      image: visionImage,
      text: `We aim to establish a fully integrated poultry ecosystem encompassing 
      hatchery operations, broiler farming, and state-of-the-art processing 
      facilities. This vertical integration ensures quality control, cost efficiency, 
      and maximum market responsiveness.`,
    },
    {
      id: 1,
      title: "Strategic Location",
      image: placeImage,
      text: `Our facilities will be situated in Mampad, Kerala on long-term leasehold 
      land, providing excellent access to both rural farming communities and 
      urban markets while minimizing fixed capital expenditure.`,
    },
    {
      id: 2,
      title: "Expert Leadership",
      image: leaderImage,
      text: `The project is led by Mr. Azad Kalarikkal, who brings over 15 years of 
      specialized experience in poultry operations, ensuring professional 
      management and industry best practices.`,
    },
  ];

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-white py-16 px-6 md:px-12 font-serif">
      {/* Default 3-image grid */}
      {activeIndex === null ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-amber-500">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className="relative cursor-pointer"
              onClick={() => handleClick(index)}
            >
              <img
                src={section.image}
                alt={section.title}
                className="w-full h-[400px] object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition duration-300">
                <h2 className="text-white text-2xl font-semibold">
                  {section.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Expanded view: image + text side by side
        <AnimateOnScroll animation="animate__fadeInUp">
          <div
            className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-8 border-2 border-amber-500"
          >
            <img
              src={sections[activeIndex].image}
              alt={sections[activeIndex].title}
              className="w-full h-[400px] object-cover shadow-lg cursor-pointer"
              onClick={() => handleClick(activeIndex)} // click again resets view
            />
            <div className="text-center md:text-left px-4">
              <h2 className="text-4xl font-semibold text-green-800 mb-4">
                {sections[activeIndex].title}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed text-justify">
                {sections[activeIndex].text}
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      )}
    </div>
  );
};

export default SummarySection;
