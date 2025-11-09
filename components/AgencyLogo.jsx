import React from 'react';  
import { motion } from 'framer-motion';  
import { Edit, Zap, Rocket } from 'lucide-react';  

const AgencyLogo = ({ className = '' }) => {  
  const handleLogoClick = () => {
    // Scroll suave al inicio de la página
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (  
    <motion.div  
      className={`flex items-center gap-2 cursor-pointer ${className}`}  
      initial={{ opacity: 0, scale: 0.8 }}  
      animate={{ opacity: 1, scale: 1 }}  
      transition={{ duration: 0.8, ease: "easeOut" }}  
      whileHover={{ scale: 1.03 }}  
      whileTap={{ scale: 0.98 }}
      onClick={handleLogoClick}
    >  
      <motion.div  
        className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg flex items-center justify-center p-1 cursor-pointer"  
        initial={{ boxShadow: "0 0 0 rgba(59, 130, 246, 0.1)" }}  
        animate={{  
          boxShadow: [  
            "0 0 10px rgba(59, 130, 246, 0.15)",  
            "0 0 20px rgba(59, 130, 246, 0.25)",  
            "0 0 15px rgba(59, 130, 246, 0.1)"  
          ]  
        }}  
        transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}  
        whileHover={{ scale: 1.05, boxShadow: "0 5px 25px rgba(59, 130, 246, 0.35)" }}  
      >  
        <div className="w-full h-full bg-white rounded-md flex flex-col items-center justify-center p-2 space-y-1">  
          <motion.div  
            initial={{ y: -10, opacity: 0 }}  
            animate={{ y: 0, opacity: 1 }}  
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}  
            whileHover={{ rotate: 180, y: -5 }}  
          >  
            <Edit className="w-3 h-3 text-gray-700" />  
          </motion.div>  
          <motion.div  
            initial={{ y: -5, opacity: 0, rotate: -10 }}  
            animate={{ y: 0, opacity: 1, rotate: 0 }}  
            transition={{ delay: 0.4, type: "spring", stiffness: 400 }}  
            whileHover={{ rotate: -90, y: -3 }}  
          >  
            <Zap className="w-3 h-3 text-yellow-500 -mt-1" />  
          </motion.div>  
          <motion.div  
            initial={{ y: 5, opacity: 0, rotate: 10 }}  
            animate={{ y: 0, opacity: 1, rotate: 0 }}  
            transition={{ delay: 0.6, type: "spring", stiffness: 500, damping: 10 }}  
            whileHover={{ rotate: 90, y: 3 }}  
          >  
            <Rocket className="w-3 h-3 text-red-500 -mt-1 rotate-45" />  
          </motion.div>  
        </div>  
      </motion.div>  
      <motion.div  
        className="flex flex-col cursor-pointer"  
        initial={{ x: 20, opacity: 0 }}  
        animate={{ x: 0, opacity: 1 }}  
        transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}  
        whileHover={{ scale: 1.01 }}  
      >  
        <motion.h1  
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm leading-tight"  
          initial={{ y: 10 }}  
          animate={{  
            y: 0,  
            textShadow: [  
              "0 0 5px rgba(59, 130, 246, 0.1)",  
              "0 0 10px rgba(59, 130, 246, 0.2)",  
              "0 0 5px rgba(59, 130, 246, 0.1)"  
            ]  
          }}  
          transition={{  
            delay: 1.0,  
            type: "spring",  
            stiffness: 200,  
            textShadow: { duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }  
          }}  
          whileHover={{ scale: 1.02, textShadow: "0 0 15px rgba(59, 130, 246, 0.4)" }}  
        >  
          DigitalFlow  
        </motion.h1>  
        <motion.p  
          className="text-xs text-gray-500 font-medium tracking-wide leading-tight -mt-6"  
          initial={{ y: 5, opacity: 0 }}  
          animate={{ y: 0, opacity: 1 }}  
          transition={{ delay: 1.2, duration: 0.4 }}  
          whileHover={{ scale: 1.01, color: "#6b7280", textShadow: "0 0 5px rgba(107, 114, 128, 0.2)" }}  
        >  
          Digital • Fluido • Innovador  
        </motion.p>  
      </motion.div>  
    </motion.div>  
  );  
};  

export default AgencyLogo;