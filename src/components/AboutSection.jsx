import { MapPin, MessageCircle, Clock } from 'lucide-react';

const AboutSection = () => {
  const benefits = [
    {
      icon: <MapPin className="w-12 h-12 text-[#0d9488]" />,
      title: "No DIY Disasters",
      description: "You know that feeling when you've spent hours on a website builder and it still looks like garbage? We prevent that. Professional results, every time."
    },
    {
      icon: <MessageCircle className="w-12 h-12 text-[#0d9488]" />,
      title: "Fixed Pricing, No Surprises",
      description: "Our prices are on this page. What you see is what you pay. No hidden costs, no scope creep, no 'oh, that's extra' conversations."
    },
    {
      icon: <Clock className="w-12 h-12 text-[#0d9488]" />,
      title: "7-Day Delivery",
      description: "We know you need it done yesterday. Your website goes live in 7 days, guaranteed. Because time is money in business."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-6">
            Why Northern Rivers Businesses Choose Us Over <span className="text-[#0d9488]">DIY</span>
          </h2>
          <p className="text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            We're Northern Rivers Digital. We build websites for local businesses who are too busy running their business to mess around with website builders.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-[#F2F2F2] border-4 border-black shadow-[6px_6px_0px_0px_#000000] p-8 transition-all duration-200 hover:shadow-[10px_10px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] p-4 inline-block">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-black text-[#1e3a8a] mb-4">
                  {benefit.title}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

