import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import AgencyLogo from './AgencyLogo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 shadow-sm"
    >
      <div className="container-responsive py-4 flex items-center justify-between">
        <AgencyLogo />
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Servicios</a>
          <a href="#why-us" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Por Qué Nosotros</a>
          <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contacto</a>
          <motion.button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Empezar Proyecto
          </motion.button>
        </nav>

        <motion.button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileTap={{ scale: 0.95 }}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-white/95 border-t"
        >
          <div className="px-4 py-4 space-y-4">
            <a href="#services" className="block text-gray-700 hover:text-blue-600">Servicios</a>
            <a href="#why-us" className="block text-gray-700 hover:text-blue-600">Por Qué Nosotros</a>
            <a href="#contact" className="block text-gray-700 hover:text-blue-600">Contacto</a>
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold">
              Empezar Proyecto
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;