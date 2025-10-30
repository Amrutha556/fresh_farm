import { FaEgg, FaDrumstickBite, FaIndustry, FaTruck } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Hatchery Unit",
    text: "4.8 lakh chicks capacity at a time with advanced incubation technology ensuring healthy chick production. Annual chick output of 73 lakh chicks based on 24-day cycles.",
    icon: <FaEgg className="text-4xl text-amber-600" />,
  },
  {
    id: 2,
    title: "Broiler Integration",
    text: "80% chicks reared (58.4 lakh birds/year) in a 45-day rearing cycle. 20% of chicks sold externally.",
    icon: <FaDrumstickBite className="text-4xl text-amber-600" />,
  },
  {
    id: 3,
    title: "Processing Unit",
    text: "2,000 birds/hour automated capacity. Modern facility meeting international food safety standards.",
    icon: <FaIndustry className="text-4xl text-amber-600" />,
  },
  {
    id: 4,
    title: "Cold Chain & Distribution",
    text: "Comprehensive logistics network with refrigerated vehicles and cold storage. Multiple revenue streams from chicks, live poultry, and ready-to-cook meat.",
    icon: <FaTruck className="text-4xl text-amber-600" />,
  },
];

const ProjectScopeSection = () => {
  return (
    <section className="bg-linear-to-b from-amber-100 to-white py-16 px-6 md:px-20 text-center">
      <h2 className="text-4xl font-bold text-green-900 mb-14 font-serif">Project Scope</h2>

      {/* Steps Container */}
      <div className="relative flex flex-col md:flex-row md:justify-between md:items-start max-w-7xl mx-auto">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="relative flex flex-col items-center text-center md:w-1/4 px-4"
          >
            {/* Horizontal line behind icons (only between steps) */}
            {index > 0 && (
              <div className="hidden md:block absolute top-10 left-0 w-full h-1 bg-linear-to-r from-amber-100 to-amber-500 z-0 -translate-x-1/2"></div>
            )}

            {/* Circle + Icon */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center shadow-md border-4 border-amber-200">
                {step.icon}
              </div>
              <div className="absolute -bottom-4 w-8 h-8 bg-green-900 text-white rounded-full flex items-center justify-center font-bold">
                {step.id}
              </div>
            </div>

            {/* Step Text */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-800 mb-2 font-serif">
                {step.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed font-medium text-justify font-serif">
                {step.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectScopeSection;
