// import banner from "../assets/home_banner.png";
import bannerVideo from "../assets/video.mp4";
import Footer from "../components/Footer";
import 'animate.css';
import SummarySection from "../components/SummarySection";
import AnimateOnScroll from "../components/AnimateOnScroll";
import ProjectScopeSection from "../components/ProjectScopeSection";
import { FaEgg, FaTruck, FaIndustry } from "react-icons/fa";
import { GiWheat } from "react-icons/gi";


const HomePage = () => {
    return (
        <div className="mx-auto min-h-screen overflow-x-hidden">
            <div className="relative w-full h-[600px] overflow-hidden">
                <video 
                    src={bannerVideo}
                    autoPlay
                    loop
                    muted
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-12 md:px-20 bg-black/30">
                    <div className="flex items-start">
                        {/* Left vertical line */}
                        <div className="w-1 h-52 bg-linear-to-b from-lime-300 to-white mr-6 rounded-full"></div>

                        {/* Text content */}
                        <div className="w-1/2">
                            <AnimateOnScroll animation="animate__fadeInLeft">
                                <h1 className="text-5xl md:text-6xl font-normal mb-4 tracking-wide font-serif">
                                Malabari Farm
                                </h1>
                                <p className="font-normal text-2xl mb-4">Over 15 years of specialized experience</p>
                            </AnimateOnScroll>

                            <AnimateOnScroll animation="animate__fadeInUp">
                                <p className="text-sm md:text-lg text-amber-200 mb-4 font-normal">
                                Delivering trust and taste with every chick — where care,
                                quality, and sustainability come together to nourish your table.
                                </p>
                            </AnimateOnScroll>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative bg-linear-to-r from-amber-50 to-yellow-100 py-16 px-8 md:px-20 font-serif overflow-hidden">
                <AnimateOnScroll animation="animate__fadeInUp">
                    {/* Decorative background circle */}
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl"></div>

                    {/* Heading */}
                    <div className="text-center mb-10 relative z-10">
                    <h2 className="text-4xl font-bold text-amber-800 mb-2">
                        Malabari Farm Fresh Poultry
                    </h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 rounded-full"></div>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed text-justify">
                        Welcome to the Malabari Farm Fresh Poultry - a fully integrated poultry 
                        ecosystem from hatchery to retail. This ambitious venture, promoted by industry 
                        expert Mr. Azad Kalarikkal, represents a significant investment opportunity in 
                        India's growing poultry sector. Located strategically in Mampad Panchayath in Ernand, 
                        Malappuram, Kerala, our project combines cutting-edge technology with deep market 
                        expertise to create sustainable value for investors and consumers alike.
                    </p>
                    </div>

                    {/* Feature highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center relative z-10">
                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                        <div className="w-14 h-14 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-3xl mb-4">
                            <FaEgg/>
                        </div>
                        <h3 className="font-semibold text-lg text-amber-700">Hatchery Excellence</h3>
                        <p className="text-gray-600 text-sm mt-2">
                        Premium hatchery care ensuring strong and healthy chicks.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                        <div className="w-14 h-14 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-3xl mb-4">
                            <GiWheat/>
                        </div>
                        <h3 className="font-semibold text-lg text-amber-700">Sustainable Feed</h3>
                        <p className="text-gray-600 text-sm mt-2">
                        Naturally sourced feed for nutritious and ethical production.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                        <div className="w-14 h-14 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-3xl mb-4">
                            <FaIndustry/>
                        </div>
                        <h3 className="font-semibold text-lg text-amber-700">Modern Facilities</h3>
                        <p className="text-gray-600 text-sm mt-2">
                        Cutting-edge infrastructure for safe, hygienic poultry operations.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                        <div className="w-14 h-14 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-3xl mb-4">
                            <FaTruck/>
                        </div>
                        <h3 className="font-semibold text-lg text-amber-700">Reliable Delivery</h3>
                        <p className="text-gray-600 text-sm mt-2">
                        Timely supply and support for farmers across the region.
                        </p>
                    </div>
                    </div>
                </AnimateOnScroll>
            </div>
            <SummarySection/>
            <ProjectScopeSection/>
            <Footer/>
        </div>
    );
};
export default HomePage;