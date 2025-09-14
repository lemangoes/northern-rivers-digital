import { Star, Quote } from 'lucide-react';

const ProjectsSection = () => {
  const testimonials = [
    {
      rating: 5,
      text: "Honestly, I was going to try Wix myself. Thank god I didn't. These guys had my cafe's website done in a week and it actually brings in customers. Worth every dollar.",
      name: "Sarah M.",
      business: "Byron Bay Cafe Owner"
    },
    {
      rating: 5,
      text: "My Echo ad was working, but people kept asking for my website. Now they see the ad, check out my website, and call. Simple as that.",
      name: "Mike T.",
      business: "Lismore Electrician"
    },
    {
      rating: 5,
      text: "Finally, someone who speaks plain English. No tech jargon, just 'here's what we'll do, here's what it costs, here's when it'll be done.' Refreshing.",
      name: "Jenny L.",
      business: "Ballina Wellness Center"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-6">
            What Northern Rivers Business Owners <span className="text-[#0d9488]">Actually Say</span>
          </h2>
          <p className="text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Real feedback from real local businesses. No fake reviews, no cherry-picking.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-[#F2F2F2] border-4 border-black shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star 
                    key={starIndex} 
                    className="w-6 h-6 fill-[#FF714B] text-[#FF714B]" 
                  />
                ))}
              </div>

              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-12 h-12 text-[#1e3a8a]" />
              </div>

              {/* Testimonial Text */}
              <p className="text-lg text-gray-700 leading-relaxed mb-8 font-medium">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t-4 border-black pt-6">
                <p className="font-black text-[#1e3a8a] text-xl mb-1">
                  {testimonial.name}
                </p>
                <p className="text-gray-600 font-bold">
                  {testimonial.business}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Echo Advertiser Special Section */}
        <div className="mt-20 bg-[#1e3a8a] border-4 border-black shadow-[8px_8px_0px_0px_#000000] p-8 lg:p-12 text-white">
          <div className="text-center">
            <h3 className="text-4xl lg:text-5xl font-black mb-6">
              Echo Advertisers: Your Ad is Working. Let's Make it Work Harder.
            </h3>
            <p className="text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Your Echo ad gets people interested. But here's what happens next: they look you up online. 
              If they can't find you, or your website looks dodgy, they call your competitor instead.
            </p>
            
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              We've helped dozens of Echo advertisers turn their print ads into a complete marketing system. 
              Your ad gets their attention, your website gets their business.
            </p>
            
            <div className="bg-[#0d9488] border-4 border-black shadow-[6px_6px_0px_0px_#000000] p-6 mb-8 inline-block">
              <p className="text-2xl font-black">Free Website Audit for Echo Advertisers</p>
            </div>
            
            <button className="bg-[#0d9488] text-white border-4 border-black font-bold px-8 py-4 text-xl shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200">
              Claim Your Free Audit
            </button>
            
            <p className="text-sm mt-6 opacity-90">
              <strong>No sales pitch. Just honest feedback on how a professional website could amplify your existing advertising.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

