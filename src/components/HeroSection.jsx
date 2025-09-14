import { CheckCircle, Phone, MapPin } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#F2F2F2] overflow-hidden">
      <div className="container mx-auto px-6 py-8 lg:py-12">
        {/* Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-6 py-2 border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold">
            <MapPin className="w-4 h-4" />
            Northern Rivers NSW • Serving Australia Wide
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-6xl lg:text-8xl font-black leading-none mb-4">
            <span className="text-[#1e3a8a]">WE BUILD WEBSITES</span>
          </h1>
          <h1 className="text-6xl lg:text-8xl font-black leading-none mb-4">
            <span className="text-[#1e3a8a]">THAT GET YOU</span>
          </h1>
          <h1 className="text-6xl lg:text-8xl font-black leading-none">
            <span className="text-[#0d9488]">Customers.</span>
          </h1>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Subheading */}
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed text-center lg:text-left font-medium mb-4">
              No DIY disasters. No tech headaches. Just a professional website that works - delivered in <strong className="text-[#1e3a8a]">7 days</strong> with transparent, fixed pricing.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed text-center lg:text-left">
              Look, we get it. You've probably thought about doing it yourself. Maybe you've even started. But here's the thing - your time is worth more than wrestling with website builders at 11pm. We build websites for Northern Rivers businesses who want results, not stress.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="bg-[#0d9488] text-white border-4 border-black font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] px-8 py-4 text-lg">
                Get Your Free Website Audit
              </button>
              <a 
                href="tel:0479097861"
                className="bg-[#1e3a8a] text-white border-4 border-black font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] px-8 py-4 text-lg flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call 0479 097 861
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-bold text-gray-800">7-Day Delivery Guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-bold text-gray-800">Fixed Pricing (No Surprises)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-bold text-gray-800">Local Northern Rivers Team</span>
              </div>
            </div>
          </div>
          
          {/* Right side - Hero Image Placeholder */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative">
              {/* Large frame for hero image */}
              <div className="bg-white border-6 border-black shadow-[12px_12px_0px_0px_#000000] transition-all duration-200 hover:shadow-[16px_16px_0px_0px_#000000] hover:translate-x-[-3px] hover:translate-y-[-3px] w-96 h-96 lg:w-[500px] lg:h-[500px] flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-[#1e3a8a] border-4 border-black shadow-[6px_6px_0px_0px_#000000] mx-auto mb-6 flex items-center justify-center">
                    <span className="text-white font-black text-4xl">NRD</span>
                  </div>
                  <h3 className="text-2xl font-black text-[#1e3a8a] mb-2">Northern Rivers</h3>
                  <h3 className="text-2xl font-black text-[#0d9488]">Digital</h3>
                  <p className="text-gray-600 font-medium mt-4">Professional websites that bring you more customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

