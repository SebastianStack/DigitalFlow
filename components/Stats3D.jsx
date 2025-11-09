import React from 'react';
import { motion } from 'framer-motion';
import { Tilt } from 'react-parallax-tilt';
import { Users, Award, Clock, Zap } from 'lucide-react';

const Stats3D = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Clientes",
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: Award,
      number: "98%",
      label: "Satisfacción",
      color: "from-green-400 to-emerald-400"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Soporte",
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: Zap,
      number: "3D",
      label: "Tecnología",
      color: "from-yellow-400 to-orange-400"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 hidden lg:block"
    >
      <div className="flex space-x-6">
        {stats.map((stat, index) => (
          <Tilt
            key={index}
            glareEnable={true}
            glareMaxOpacity={0.2}
            scale={1.1}
            className="w-24 h-24"
          >
            <motion.div
              animate={{ 
                rotateY: [0, 5, -5, 0],
                rotateX: [0, 2, -2, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                delay: index * 0.5
              }}
              className="w-full h-full glass-effect rounded-2xl flex flex-col items-center justify-center p-3 relative overflow-hidden group cursor-pointer"
            >
              {/* Fondo animado */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
              
              {/* Icono */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="mb-1"
              >
                <stat.icon className="w-6 h-6 text-white" />
              </motion.div>
              
              {/* Número */}
              <div className="text-white font-bold text-sm">{stat.number}</div>
              
              {/* Label */}
              <div className="text-white/80 text-xs">{stat.label}</div>
              
              {/* Efecto hover */}
              <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-2xl" />
            </motion.div>
          </Tilt>
        ))}
      </div>
    </motion.div>
  );
};

export default Stats3D;