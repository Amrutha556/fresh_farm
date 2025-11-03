import { FaProjectDiagram, FaBolt, FaFileContract, FaUserTie } from "react-icons/fa";

const ProjectHighlight = () => {
  const highlights = [
    {
      icon: <FaProjectDiagram className="text-green-700 text-3xl" />,
      title: "Full Integration",
      description:
        "Complete backward and forward integration from hatchery to retail, enabling quality control throughout the value chain and maximizing margins at each stage of production.",
    },
    {
      icon: <FaBolt className="text-green-700 text-3xl" />,
      title: "Modern Technology",
      description:
        "State-of-the-art automated processing equipment, ensuring consistency, efficiency, and compliance with international quality standards.",
    },
    {
      icon: <FaFileContract className="text-green-700 text-3xl" />,
      title: "Regulatory Compliance",
      description:
        "Full adherence to food safety regulations and environmental norms, including advanced Effluent Treatment Plant (ETP) and proper waste management systems.",
    },
    {
      icon: <FaUserTie className="text-green-700 text-3xl" />,
      title: "Expert Management",
      description:
        "Leadership by a proven industry expert with 15+ years of specialized experience and strong market relationships throughout Kerala's poultry ecosystem.",
    },
  ];

  return (
    <div className="py-12 px-6 bg-white">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold font-serif text-center mb-10 text-gray-800">
        Key Project Highlights
      </h2>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 p-5 rounded-lg shadow-lg transition-shadow"
          >
            {/* Icon */}
            <div>{item.icon}</div>

            {/* Text */}
            <div className="font-serif">
              <h3 className="text-xl font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-lg text-justify text-gray-600 mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectHighlight;
