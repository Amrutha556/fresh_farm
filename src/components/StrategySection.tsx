import AnimateOnScroll from "./AnimateOnScroll";

const ExitStrategySection = () => {
  return (
    <AnimateOnScroll animation="animate__zoomIn">
    <section className="bg-[#3b8c5a] py-16 px-8 font-serif mb-10">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
          Exit Strategy
        </h2>
        <p className="text-white max-w-3xl mx-auto text-lg">
          Long-term strategies focused on scalability, expansion, and sustainable
          investor returns.
        </p>
      </div>

      {/* Timeline */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 text-center">
        <div className="relative">
          <div className="w-10 h-10 bg-gray-50 text-green-800 rounded-full flex items-center justify-center mx-auto font-semibold">
            1
          </div>
          <h3 className="text-lg font-semibold text-white mt-4">
            Strategic Buyout
          </h3>
          <p className="text-white text-lg max-w-xs mt-2">
            Acquisition by major poultry processors expanding their Kerala operations.
          </p>
        </div>

        <div className="hidden md:block h-0.5 w-16 bg-white/50"></div>

        <div className="relative">
          <div className="w-10 h-10 bg-gray-50 text-green-800 rounded-full flex items-center justify-center mx-auto font-semibold">
            2
          </div>
          <h3 className="text-lg font-semibold text-white mt-4">
            GCC Expansion
          </h3>
          <p className="text-white text-lg max-w-xs mt-2">
            Partnerships for Halal-certified poultry exports to Middle Eastern markets.
          </p>
        </div>

        <div className="hidden md:block h-0.5 w-16 bg-white/50"></div>

        <div className="relative">
          <div className="w-10 h-10 bg-gray-50 text-green-800 rounded-full flex items-center justify-center mx-auto font-semibold">
            3
          </div>
          <h3 className="text-lg font-semibold text-white mt-4">
            Public Listing
          </h3>
          <p className="text-white text-lg max-w-xs mt-2">
            IPO after consistent growth and profitability within 5 years.
          </p>
        </div>
      </div>

      {/* Risk Mitigation */}
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <h3 className="text-xl font-semibold text-white/80 mb-4">
          Risk Mitigation
        </h3>
        <ul className="inline-block text-white text-lg space-y-2 list-disc list-inside text-left">
          <li>Leasehold land lowers capital risk and boosts flexibility.</li>
          <li>Diverse revenue streams reduce dependency on single markets.</li>
          <li>Strong internal controls and regulatory compliance in place.</li>
        </ul>
      </div>
    </section>
    </AnimateOnScroll>
  );
};

export default ExitStrategySection;
