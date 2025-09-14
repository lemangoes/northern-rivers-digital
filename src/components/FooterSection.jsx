import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const FooterSection = () => {
  const serviceTowns = [
    "Byron Bay", "Ballina", "Lismore", "Tweed Heads", "Murwillumbah", 
    "Casino", "Kyogle", "Nimbin", "Mullumbimby", "Brunswick Heads"
  ];

  return (
    <section className="py-20 bg-[#1e3a8a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Final Call-to-Action */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-6 text-white">
            Ready to Stop Thinking About It and Just <span className="text-[#0d9488]">Get it Done?</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-white max-w-4xl mx-auto mb-8 leading-relaxed">
            Look, you've been thinking about getting a proper website for months. Maybe years. Stop overthinking it. Give us a call, we'll have an honest chat about what you need.
          </p>
          
          <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_#000000] p-6 mb-12 inline-block">
            <p className="text-lg font-bold text-gray-800">
              I'm Liam, and I personally oversee every website we build. If you're not happy with your website, I'll fix it or refund your money. That's my guarantee.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 justify-center mb-16">
            <a 
              href="tel:0479097861"
              className="bg-[#0d9488] text-white border-4 border-black font-bold px-8 py-4 text-xl shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200 flex items-center gap-3"
            >
              <Phone className="w-6 h-6" />
              Call 0479 097 861
            </a>
            <button className="bg-white text-[#1e3a8a] border-4 border-black font-bold px-8 py-4 text-xl shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200">
              Get Free Website Audit
            </button>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Details */}
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] p-8">
            <h3 className="text-3xl font-black text-[#1e3a8a] mb-6">Get In Touch</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-[#0d9488] border-2 border-black p-3">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Phone</p>
                  <a href="tel:0479097861" className="text-[#1e3a8a] font-bold text-lg hover:text-[#0d9488]">
                    0479 097 861
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#0d9488] border-2 border-black p-3">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Email</p>
                  <a href="mailto:Liam@NRDStudio.com.au" className="text-[#1e3a8a] font-bold text-lg hover:text-[#0d9488]">
                    Liam@NRDStudio.com.au
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#0d9488] border-2 border-black p-3">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Website</p>
                  <a href="https://NRDStudio.com.au" className="text-[#1e3a8a] font-bold text-lg hover:text-[#0d9488]">
                    NRDStudio.com.au
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service Area */}
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] p-8">
            <h3 className="text-3xl font-black text-[#1e3a8a] mb-6">Service Area</h3>
            <p className="text-lg text-gray-700 mb-6">
              Proudly serving Northern Rivers NSW and beyond. Based locally, we understand local business.
            </p>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#0d9488] border-2 border-black p-3">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <p className="font-bold text-gray-800">Northern Rivers NSW</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {serviceTowns.map((town, index) => (
                <div 
                  key={index}
                  className="bg-[#F2F2F2] border-2 border-black px-3 py-2 text-center font-bold text-sm text-gray-800"
                >
                  {town}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t-4 border-white pt-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center">
              <span className="text-[#1e3a8a] font-black text-2xl">NRD</span>
            </div>
            <div className="text-left">
              <h4 className="text-2xl font-black text-white">Northern Rivers <span className="text-[#0d9488]">Digital</span></h4>
              <p className="text-white opacity-90">Professional websites that bring you more customers</p>
            </div>
          </div>
          
          <p className="text-white opacity-75 text-sm">
            © 2024 Northern Rivers Digital. ABN: [Insert ABN]. All prices include GST. No hidden fees, no ongoing contracts unless you want them.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;

