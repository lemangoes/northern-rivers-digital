import { Briefcase, Calendar, MapPin, ExternalLink, Star, CheckCircle } from 'lucide-react';

const ExperienceSection = () => {
  const pricingPlans = [
    {
      title: 'Free Explorer',
      price: 'FREE',
      period: 'FOREVER',
      features: [
        'Access to 2 complete games',
        '1 hour daily playtime',
        'Basic character customization',
        'Safe chat with friends'
      ],
      color: 'bg-[#FF714B]',
    },
    {
      title: 'Adventure Pack',
      price: '$9.99',
      period: '/month',
      features: [
        'All 4 premium games',
        'Unlimited playtime',
        'Advanced creation tools',
        'Priority customer support',
        'Exclusive monthly content'
      ],
      color: 'bg-[#C71E64]',
    },
    {
      title: 'Ultimate Hero',
      price: '$19.99',
      period: '/month',
      features: [
        'Everything in Adventure Pack',
        'Early access to new games',
        'Special VIP character items',
        'Personal gaming coach sessions',
        'Family sharing (up to 4 kids)'
      ],
      color: 'bg-[#4D2D8C]',
    }
  ];

  const testimonials = [
    {
      quote: "My daughter has been playing Castle Quest for months and I'm amazed at how much her problem-solving skills have improved. Plus, she's learning about history and mythology without even realizing it!",
      author: "Sarah M.",
      role: "Mom of 8-year-old Emma",
      rating: 5
    },
    {
      quote: "Finally, games that are actually educational AND fun. My twin boys love Space Explorers and now they want to be astronauts when they grow up!",
      author: "Mike T.",
      role: "Dad of 10-year-old twins",
      rating: 5
    },
    {
      quote: "The safety features give me peace of mind, and the creativity tools in Rainbow Art Studio have helped my shy daughter express herself in wonderful new ways.",
      author: "Lisa K.",
      role: "Mom of 6-year-old Sofia",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-[#F2F2F2] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border-4 border-black px-6 py-3 font-bold shadow-[4px_4px_0px_0px_#000000] mb-8">
            <Briefcase className="w-5 h-5 text-[#C71E64]" />
            Choose Your Plan
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black mb-6">
            <span className="gradient-text">Ready to Start</span>
            <br />
            <span className="gradient-text">Your Adventure?</span>
          </h2>
          
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Choose the perfect plan for your young adventurer
          </p>
        </div>

        {/* Pricing Plans */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`relative ${plan.popular ? 'scale-105' : ''}`}>
              <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] p-8 text-center h-full flex flex-col">
                <h3 className="text-2xl font-black mb-4">{plan.title}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-lg text-gray-600">{plan.period}</span>
                </div>
                
                <div className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#FF714B] flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full ${plan.color} text-white border-4 border-black font-bold py-4 hover:shadow-[4px_4px_0px_0px_#000000] transition-all mt-auto`}>
                  {plan.price === 'FREE' ? 'Start Playing Free' : 'Get Started'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h3 className="text-3xl font-black mb-12 text-center">
            <span className="gradient-text">What Parents Are Saying</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="text-center">
                  <div className="font-bold text-gray-800">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_#000000] hover:translate-x-[-2px] hover:translate-y-[-2px] max-w-2xl mx-auto p-8 bg-gradient-to-r from-[#FF714B] to-[#C71E64] text-white">
            <h3 className="text-3xl font-black mb-4">Join the PixelPlay Family Today!</h3>
            <p className="text-lg mb-6 opacity-90">
              Ready to dive into worlds of wonder? Create your free account in just 2 minutes! No credit card needed to start playing.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="bg-white text-[#FF714B] px-8 py-4 font-bold border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all">
                Start Playing Free
              </button>
              <button className="bg-transparent border-4 border-white text-white px-8 py-4 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all">
                Watch Game Trailers
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

