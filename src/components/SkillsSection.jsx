import { CheckCircle, Star, TrendingUp } from 'lucide-react';

const SkillsSection = () => {
  const packages = [
    {
      name: "Website Package",
      price: "$1,500",
      tagline: "Get Online, Start Getting Found",
      badge: "Most Popular",
      badgeColor: "bg-[#0d9488]",
      features: [
        "Professional website that doesn't look like a template",
        "Mobile-friendly (because everyone's on their phone)",
        "Contact forms that actually work",
        "7-day delivery guarantee",
        "No ongoing fees to us"
      ],
      perfectFor: "Any Northern Rivers business that needs a professional online presence without the drama."
    },
    {
      name: "Website + SEO Package",
      price: "$2,000",
      tagline: "Get Found When Locals Search",
      badge: "Best Value",
      badgeColor: "bg-[#1e3a8a]",
      features: [
        "Everything in the Website Package, plus:",
        "Local SEO setup (so you show up on Google)",
        "Google My Business optimization",
        "Basic SEO that actually works"
      ],
      perfectFor: "Businesses ready to get serious about being found online by local customers."
    }
  ];

  const addOns = [
    "Professional Photography: $500",
    "E-commerce Setup: $800", 
    "Social Media Integration: $300",
    "Monthly Maintenance: $150/month",
    "Advanced Contact Forms: $200"
  ];

  return (
    <section id="services" className="py-20 bg-[#F2F2F2]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-6">
            Transparent Pricing. No Hidden Costs. No <span className="text-[#0d9488]">Bullshit.</span>
          </h2>
          <p className="text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Two packages. Fixed prices. Everything included. Choose what works for your business.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] relative"
            >
              {/* Badge */}
              <div className={`absolute -top-4 left-6 ${pkg.badgeColor} text-white px-4 py-2 border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold text-sm`}>
                {pkg.badge}
              </div>
              
              <div className="p-8">
                {/* Package Header */}
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-black text-[#1e3a8a] mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xl font-bold text-gray-700 mb-4">
                    {pkg.tagline}
                  </p>
                  <div className="text-5xl font-black text-[#0d9488] mb-6">
                    {pkg.price}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-lg text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Perfect For */}
                <div className="bg-[#F2F2F2] border-2 border-black p-4 mb-6">
                  <p className="font-bold text-[#1e3a8a] mb-2">Perfect for:</p>
                  <p className="text-gray-700">{pkg.perfectFor}</p>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-[#0d9488] text-white border-4 border-black font-bold py-4 text-lg shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200">
                  Get Started Today
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Add-Ons */}
        <div className="text-center">
          <h3 className="text-3xl font-black text-[#1e3a8a] mb-8">Popular Add-Ons</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {addOns.map((addOn, index) => (
              <div 
                key={index}
                className="bg-white border-2 border-black px-6 py-3 shadow-[3px_3px_0px_0px_#000000] font-bold text-gray-800 hover:shadow-[5px_5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200"
              >
                {addOn}
              </div>
            ))}
          </div>
          
          {/* Pricing Transparency Note */}
          <div className="text-center mt-12">
            <p className="text-lg font-bold text-gray-800 italic">
              *All prices include GST. No setup fees. No surprises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

