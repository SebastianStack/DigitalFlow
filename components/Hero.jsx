import React from 'react';  
import { motion } from 'framer-motion';  
import { ArrowRight, Play, Sparkles, Zap, Layers, Box, Circle, Bot } from 'lucide-react';

const Hero = ({ onOpenChat }) => {  
  const scrollToSection = (sectionId) => {  
    const element = document.getElementById(sectionId);  
    if (element) {  
      element.scrollIntoView({ behavior: 'smooth' });  
    }  
  };

  const handleChatClick = () => {
    if (onOpenChat) {
      onOpenChat();
    }
  };  

  return (  
    <section  
      id="home"  
      className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"  
    >  
      {/* Elementos 3D CSS de fondo */}
      <div className="absolute inset-0">
        {/* Formas geométricas flotantes */}
        <motion.div
          animate={{ 
            rotateX: [0, 360],
            rotateY: [0, 180],
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-lg backdrop-blur-sm"
          style={{ transform: 'rotateX(45deg) rotateY(45deg)' }}
        />
        
        <motion.div
          animate={{ 
            rotateZ: [0, 360],
            scale: [1, 1.2, 1],
            x: [0, 50, 0]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 right-1/4 w-24 h-24 bg-gradient-to-r from-pink-500/30 to-rose-500/30 rounded-full backdrop-blur-sm"
        />
        
        <motion.div
          animate={{ 
            rotateX: [0, -360],
            rotateZ: [0, 180],
            y: [0, 30, 0]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/3 left-1/3 w-20 h-20 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-lg backdrop-blur-sm"
          style={{ transform: 'rotateY(60deg)' }}
        />
      </div>
      
      {/* Overlay gradient para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />  

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">  
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh] pt-16 sm:pt-0">  
          {/* Contenido Principal */}  
          <motion.div  
            initial={{ opacity: 0, x: -50 }}  
            animate={{ opacity: 1, x: 0 }}  
            transition={{ duration: 0.8 }}  
            className="space-y-6 text-center sm:text-left"  
          >  
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6">  
              Flujo  
              <br />  
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Digital Perfecto</span>  
            </h1>  
            <p className="text-lg sm:text-xl text-gray-300 max-w-lg leading-relaxed mb-4">  
              Convertimos tus ideas en páginas web que realmente venden. Creamos sitios web que tus clientes aman usar y que te traen más ventas.  
            </p>  
            <div className="flex flex-col sm:flex-row gap-4 pt-8 pb-20 sm:pb-8">  
              <motion.button  
                onClick={() => scrollToSection('contact')}  
                whileHover={{ scale: 1.05, x: 5 }}  
                whileTap={{ scale: 0.95 }}  
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 outline-none focus:outline-none text-sm sm:text-base"  
              >  
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                Empezar Proyecto
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />  
              </motion.button>  
              <motion.button  
                onClick={() => scrollToSection('services')}  
                whileHover={{ scale: 1.05 }}  
                whileTap={{ scale: 0.95 }}  
                className="bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"  
              >  
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                Ver Servicios  
              </motion.button>
              <motion.button  
                onClick={handleChatClick}  
                whileHover={{ scale: 1.05, rotateZ: 5 }}  
                whileTap={{ scale: 0.95 }}  
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm text-sm sm:text-base"  
              >  
                <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                Consulta Gratis
              </motion.button>  
            </div>  
          </motion.div>  

          {/* Elementos 3D Interactivos CSS */}  
          <motion.div  
            initial={{ opacity: 0, x: 50 }}  
            animate={{ opacity: 1, x: 0 }}  
            transition={{ duration: 0.8, delay: 0.2 }}  
            className="hidden md:flex flex-col items-center justify-center space-y-8"  
          >  
            {/* Tarjeta 3D principal con CSS */}
            <motion.div
              whileHover={{ 
                scale: 1.05,
                rotateY: 15,
                rotateX: 5
              }}
              className="w-80 h-80 perspective-1000"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl flex flex-col items-center justify-center p-8 relative overflow-hidden transform-gpu">
                {/* Efectos de fondo */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
                
                {/* Contenido de la tarjeta */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative z-10 mb-4"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Layers className="w-10 h-10 text-white" />
                  </div>
                </motion.div>
                
                <h3 className="text-xl font-bold text-white mb-2 relative z-10">Diseño 3D</h3>
                <p className="text-sm text-white/80 text-center relative z-10">Experiencias visuales inmersivas</p>
                
                {/* Elemento flotante */}
                <motion.div
                  animate={{ 
                    y: [-5, 5, -5],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-4 right-4"
                >
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                </motion.div>
              </div>
            </motion.div>

            {/* Mini tarjetas flotantes */}
            <div className="flex space-x-4">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotateZ: [0, 5, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                whileHover={{ scale: 1.1, rotateY: 10 }}
                className="w-20 h-20 bg-gradient-to-r from-pink-500/20 to-rose-500/20 backdrop-blur-lg rounded-xl border border-white/20 flex items-center justify-center transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">UI</span>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotateY: [0, 15, -15, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                whileHover={{ scale: 1.1, rotateX: 10 }}
                className="w-20 h-20 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-xl border border-white/20 flex items-center justify-center transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">UX</span>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -8, 0],
                  rotateX: [0, 10, -10, 0]
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
                whileHover={{ scale: 1.1, rotateZ: 10 }}
                className="w-20 h-20 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-xl border border-white/20 flex items-center justify-center transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3D</span>
                </div>
              </motion.div>
            </div>
          </motion.div>  
        </div>  

        {/* Estadísticas 3D en disposición vertical lado derecho - Solo en pantallas muy grandes */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute top-40 right-4 lg:right-7 z-20 hidden xl:block"
        >
          <div className="flex flex-col space-y-5">
            {/* 500+ Proyectos */}
            <motion.div
              animate={{ 
                rotateY: [0, 5, -5, 0],
                y: [0, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity
              }}
              whileHover={{ scale: 1.1, rotateX: 10 }}
              className="w-22 h-22 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 flex flex-col items-center justify-center p-3 cursor-pointer transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Box className="w-6 h-6 text-white mb-1" />
              <div className="text-white font-bold text-sm">500+</div>
              <div className="text-white/80 text-xs">Proyectos</div>
            </motion.div>

            {/* 98% Satisfacción */}
            <motion.div
              animate={{ 
                rotateY: [0, -5, 5, 0],
                y: [0, -3, 0]
              }}
              transition={{ 
                duration: 3.5,
                repeat: Infinity,
                delay: 0.5
              }}
              whileHover={{ scale: 1.1, rotateX: -10 }}
              className="w-22 h-22 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 flex flex-col items-center justify-center p-3 cursor-pointer transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Sparkles className="w-6 h-6 text-white mb-1" />
              <div className="text-white font-bold text-sm">98%</div>
              <div className="text-white/80 text-xs">Satisfacción</div>
            </motion.div>

            {/* 24/7 Soporte */}
            <motion.div
              animate={{ 
                rotateZ: [0, 3, -3, 0],
                y: [0, -4, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                delay: 1
              }}
              whileHover={{ scale: 1.1, rotateY: 15 }}
              className="w-22 h-22 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 flex flex-col items-center justify-center p-3 cursor-pointer transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Layers className="w-6 h-6 text-white mb-1" />
              <div className="text-white font-bold text-sm">24/7</div>
              <div className="text-white/80 text-xs">Soporte</div>
            </motion.div>

            {/* 3D Diseño */}
            <motion.div
              animate={{ 
                rotateX: [0, 4, -4, 0],
                y: [0, -6, 0]
              }}
              transition={{ 
                duration: 4.5,
                repeat: Infinity,
                delay: 1.5
              }}
              whileHover={{ scale: 1.1, rotateZ: 10 }}
              className="w-22 h-22 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 flex flex-col items-center justify-center p-3 cursor-pointer transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Zap className="w-6 h-6 text-white mb-1" />
              <div className="text-white font-bold text-sm">3D</div>
              <div className="text-white/80 text-xs">Diseño</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator - Solo visible en desktop y bien posicionado */}  
        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ delay: 2.5 }}  
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center z-30 hidden sm:block"  
        >  
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center backdrop-blur-sm">  
            <motion.div  
              animate={{ y: [0, 15, 0] }}  
              transition={{ duration: 2, repeat: Infinity }}  
              className="w-1 h-3 bg-white/60 rounded-full mt-2"  
            />  
          </div>  
          <p className="text-sm text-white/60 mt-2">Explora más</p>  
        </motion.div>  
      </div>  
    </section>  
  );  
};  

export default Hero;