import bannerImage from "../assets/about.jpg";
import AnimateOnScroll from "../components/AnimateOnScroll";
import ExitStrategySection from "../components/StrategySection";
import Footer from "../components/Footer";
import ProjectHighlight from "../components/ProjectHighlightSection";

const AboutUsPage = () => {
  return (
    <>
        <div className="relative w-full h-[300px] overflow-hidden">
            {/* Background Banner Image */}
            <img
                src={bannerImage}
                alt="About Us Banner"
                className="w-full h-full object-cover brightness-75"
            />

            {/* Overlay Text */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center">
                <AnimateOnScroll animation="animate__fadeInDown animate__slow">
                    <h1 className="text-white text-4xl md:text-5xl font-semibold drop-shadow-xl font-serif whitespace-nowrap tracking-widest">
                    India's Growing Poultry Sector
                    </h1>
                </AnimateOnScroll>
            </div>
        </div>

        <div className="flex justify-center py-12 px-20 bg-gray-50">
            <div className="bg-white shadow-lg rounded-2xl max-w-7xl p-8 border border-gray-200">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 font-serif mb-10 text-left">
                    Who We Are
                </h2>

                <p className="text-gray-600 leading-relaxed text-justify font-serif text-lg">
                    The <span className="font-semibold text-amber-600">Malabari Farm Fresh Poultry Project</span> — 
                    a fully integrated poultry ecosystem that spans from hatchery to retail. 
                    Promoted by industry expert <span className="font-semibold">Mr. Azad Kalarikkal</span>, this ambitious venture 
                    presents a unique investment opportunity in <span className="font-semibold">India’s rapidly expanding poultry sector</span>.
                    <br /><br />
                    Strategically located in <span className="font-semibold">Mampad Panchayath, Ernand, Malappuram, Kerala</span>, 
                    the project blends cutting-edge technology with deep market expertise 
                    to deliver sustainable value for both investors and consumers.
                </p>
            </div>
        </div>

        {/* Equipment & Infrastructure Section */}
        <div className="bg-gray-50 py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-800 mb-4">
                Equipment & Infrastructure
                </h2>
                <p className="text-gray-600 max-w-3xl mx-auto font-serif text-lg">
                State-of-the-art processing facility with 2,000 BPH capacity, featuring sustainable design and 
                advanced cold storage infrastructure supporting the entire production chain.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10 max-w-7xl mx-auto font-serif">
                {/* Processing Technology */}
                <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200 hover:shadow-xl transition-shadow">
                    <h3 className="text-xl font-semibold text-amber-700 mb-4">Processing Technology</h3>
                    <p className="text-gray-600 leading-relaxed text-justify text-lg">
                        Our fully automated, ISO 9001:2015 certified facility processes up to 
                        <span className="font-semibold"> 2,000 birds per hour</span>, ensuring consistent quality and efficiency. 
                        Sustainability is central to our design, featuring a 
                        <span className="font-semibold"> 200 KLD Effluent Treatment Plant</span> for responsible resource management.
                    </p>
                </div>

                {/* Storage & Utilities */}
                <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200 hover:shadow-xl transition-shadow">
                    <h3 className="text-xl font-semibold text-amber-700 mb-4">Storage & Utilities</h3>
                    <ul className="text-gray-600 space-y-2 text-left text-lg">
                        <li>• Cold Room: 40 Tonne capacity</li>
                        <li>• Blast Freezer: 2 × 3.5 Tonne units</li>
                        <li>• Storage Facility: 300 Tonne capacity</li>
                        <li>• Rendering & Ice Plant onsite</li>
                        <li>• Power: 45 HP | Water: 12–15L per bird</li>
                        <li>• Ice Requirement: 1 kg per bird</li>
                    </ul>
                </div>
            </div>
        </div>
        <ExitStrategySection/>
        <ProjectHighlight/>
        <Footer/>
    </>
  );
};
export default AboutUsPage;