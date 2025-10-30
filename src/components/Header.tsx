import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/malabar_logo.png";

const Header = () => {
    const location = useLocation();
    console.log("location",location);

    return (
        <header className="sticky top-0 z-50 bg-slate-50 h-20 px-8 flex justify-between items-center overflow-visible">
            <div className="flex items-center">
                <img 
                    src={Logo} 
                    alt="Logo" 
                    className="h-46 w-auto object-contain mt-8 "
                />
            </div>
            <nav className="space-x-6 text-xl mt-4">
                <Link
                    to="/"
                    className={`inline-block px-4 py-2 rounded-full transform hover:scale-110 duration-200 font-medium transition-all ${
                        location.pathname === "/" 
                            ? "text-green-800" 
                            : "text-green-600 hover:text-green-800"
                    }`}
                >
                    Home
                </Link >
                <Link
                    to="/product"
                    className={`inline-block px-4 py-2 rounded-full transform hover:scale-110 duration-200 font-medium transition-all ${
                        location.pathname === "/product" 
                            ? "text-green-800" 
                            : "text-green-600 hover:text-green-800"
                    }`}                
                >
                    Products
                </Link >
                <Link
                    to="/about"
                    className={`inline-block px-4 py-2 rounded-full transform hover:scale-110 duration-200 font-medium transition-all ${
                        location.pathname === "/about" 
                            ? "text-green-800" 
                            : "text-green-600 hover:text-green-800"
                    }`}               
                >
                    About Us
                </Link >
                <Link
                    to="/contact"
                    className={`inline-block px-4 py-2 rounded-full transform hover:scale-110 duration-200 font-medium transition-all ${
                        location.pathname === "/contact" 
                            ? "text-green-800" 
                            : "text-green-600 hover:text-green-800"
                    }`}                
                >
                    Contact Us
                </Link >
            </nav>
        </header>
    );
};
export default Header;