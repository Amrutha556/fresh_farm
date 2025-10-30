import Footer from "../components/Footer";

const ContactPage = () => {
    return (
        <>
        <div className="bg-white min-h-screen flex items-center justify-center py-12 px-6 mb-10">
            <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
                <div className="flex-1 bg-green-700 p-8 rounded-2xl shadow-lg font-serif">
                    <h2 className="text-2xl font-bold text-white mb-10 text-center md:text-left">Let's talk</h2>
                    <p className="mb-22 text-white leading-relaxed text-justify text-lg">
                       We welcome your inquiries and look forward to discussing how this investment can drive strong 
                       returns and support agricultural growth in Kerala. Contact us for more details or to schedule a 
                       site visit 
                    </p>

                    <div className="space-y-3 text-white">
                        <p>
                            <span className="font-semibold">Promoter:</span>Azad Kalarikkal
                        </p>
                        <p>
                            <span className="font-semibold">Phone:</span> +91 9544072624 
                        </p>
                        <p>
                            <span className="font-semibold">Email:</span>{" "}
                            azadkalarikkal@gmail.com
                        </p>
                    </div>
                </div>

                <div className="flex-1 p-8 font-serif bg-gray-50 text-gray-700 rounded-2xl shadow-lg">
                     <h2 className="text-2xl font-bold text-green-700 mb-6 text-center md:text-left">
                        Get in Touch
                    </h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-gray-600 text-sm font-medium mb-1">Name</label>
                            <input 
                                type="text" 
                                className="w-full bg-white rounded-lg p-3 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-600 text-sm font-medium mb-1">Email</label>
                            <input 
                                type="email" 
                                className="w-full bg-white rounded-lg p-3 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-600 text-sm font-medium mb-1">Message</label>
                            <textarea 
                                rows={3}
                                className="w-full bg-white rounded-lg p-3 focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-green-700 hover:bg-green-600 text-white font-semibold py-2 px-6 w-full cursor-pointer rounded-lg transition duration-200"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
        <Footer/>
        </>
    );
};
export default ContactPage;