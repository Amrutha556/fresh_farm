import { FaUserTie, FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import Logo from "../assets/malabar_logo.png";

const Footer = () => {
  return (
    <footer className="bg-slate-50 mt-4 w-full overflow-x-hidden text-gray-700 py-12 px-8 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Column - Logo*/}
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center">
                <img 
                    src={Logo} 
                    alt="Logo" 
                    className="h-[250px] w-auto object-contain -mt-8 "
                />
          </div>
        </div>

        {/* Middle Column - Contact Details */}
        <div className="space-y-3 text-gray-600">
          <div className="flex items-center space-x-3 font-serif">
            <FaUserTie className="text-green-800 text-xl" />
            <p><span className="font-semibold">Promoter:</span> Azad Kalarikkal</p>
          </div>

          <div className="flex items-center space-x-3 font-serif">
            <FaEnvelope className="text-green-800 text-xl" />
            <p><span className="font-semibold">Email:</span> azadkalarikkal@gmail.com</p>
          </div>

          <div className="flex items-center space-x-3 font-serif">
            <FaPhone className="text-green-800 text-xl" />
            <p><span className="font-semibold">Phone:</span> +91 9544072624</p>
          </div>

          <div className="flex items-center space-x-3 font-serif">
            <FaMapMarkerAlt className="text-green-800 text-xl" />
            <p><span className="font-semibold">Place:</span> Mampad, Malappuram, Kerala</p>
          </div>
        </div>

        {/* Right Column - Services & Social Media */}
        <div className="flex flex-col items-center md:items-end text-gray-600">
          <h3 className="text-xl font-semibold text-gray-800 mb-2 mr-25 font-serif">Our Services</h3>
          <ul className="space-y-1 text-center md:text-left font-serif">
            <li>Sale of chicks</li>
            <li>Live bird supply for retail & RTC</li>
            <li>Sale of RTC meat, live bird bulk</li>
            <li>Direct B2C sale of live and RTC</li>
          </ul>

          <div className="flex space-x-6 mt-6 mr-27">
            <a href="#" className="text-green-800 hover:text-green-600 text-2xl transition-transform transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" className="text-green-800 hover:text-green-600 text-2xl transition-transform transform hover:scale-110">
              <FaFacebook />
            </a>
            <a href="#" className="text-green-800 hover:text-green-600 text-2xl transition-transform transform hover:scale-110">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-green-200 pt-4 font-serif">
        Copyright &copy; {new Date().getFullYear()}  Malabari Farm. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
