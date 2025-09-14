import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-[#F2F2F2]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#1e3a8a] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center">
              <span className="text-white font-black text-xl">NRD</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black text-[#1e3a8a]">
                Northern Rivers Digital
              </h1>
              <p className="text-sm text-gray-600 font-medium">
                Northern Rivers NSW • Australia Wide
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#services" 
              className="text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
            >
              Services
            </a>
            <a 
              href="#portfolio" 
              className="text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
            >
              Portfolio
            </a>
            <a 
              href="#about" 
              className="text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
            >
              About
            </a>
            <a 
              href="tel:0479097861"
              className="bg-[#FF714B] text-white border-2 border-black font-bold px-6 py-2 shadow-[3px_3px_0px_0px_#000000] hover:shadow-[5px_5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              0479 097 861
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] hover:shadow-[5px_5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#F2F2F2]">
            <div className="px-6 py-4 space-y-4">
              <a 
                href="#services" 
                className="block text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a 
                href="#portfolio" 
                className="block text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </a>
              <a 
                href="#about" 
                className="block text-lg font-bold text-gray-800 hover:text-[#FF714B] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="tel:0479097861"
                className="w-full bg-[#FF714B] text-white border-2 border-black font-bold px-6 py-3 shadow-[3px_3px_0px_0px_#000000] hover:shadow-[5px_5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call 0479 097 861
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
