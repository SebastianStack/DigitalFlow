import React from 'react';  
import { motion } from 'framer-motion';  
import { Shield, Clock, TrendingUp, Heart, Zap, Users } from 'lucide-react';  

const WhyUs = () => {  
  const advantages = [  
    {  
      icon: <Shield className="w-12 h-12 text-blue-500" />,  
      title: 'Tu Información Siempre Protegida',  
      description: 'Todos tus datos están seguros con certificados de seguridad y copias de respaldo automáticas todos los días.'  
    },  
    {  
      icon: <Clock className="w-12 h-12 text-green-500" />,  
      title: 'Te Ayudamos Cuando lo Necesites',  
      description: 'Respondemos tus dudas en menos de 2 horas, todos los días de la semana. Nunca te dejamos sin apoyo.'  
    },  
    {  
      icon: <TrendingUp className="w-12 h-12 text-purple-500" />,  
      title: 'Resultados Reales que Puedes Ver',  
      description: 'Nuestros clientes duplican sus ventas online en promedio. Te mostramos números reales desde el primer día.'  
    },  
    {  
      icon: <Heart className="w-12 h-12 text-red-500" />,  
      title: 'Diseño Único para Ti',  
      description: 'Cada detalle importa. Creamos diseños personalizados que reflejan tu negocio, no usamos plantillas genéricas.'  
    },  
    {  
      icon: <Zap className="w-12 h-12 text-yellow-500" />,  
      title: 'Tu Proyecto Listo Rápido',  
      description: 'Entregamos tu página web funcionando en 4-6 semanas. Velocidad sin sacrificar calidad.'  
    },  
    {  
      icon: <Users className="w-12 h-12 text-indigo-500" />,  
      title: 'Equipo con Experiencia Real',  
      description: 'Nuestro equipo tiene más de 10 años creando negocios exitosos. Trabajamos como si fuera nuestro propio negocio.'  
    }  
  ];  

  return (  
    <section id="why-us" className="py-16 bg-gradient-to-b from-white to-gray-50">  
      <div className="container mx-auto px-4 max-w-6xl">  
        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          className="text-center mb-12"  
        >  
          <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Por Qué Elegirnos?</h2>  
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Entre tantas opciones, nosotros nos destacamos por resultados reales y acompañarte siempre.</p>  
        </motion.div>  

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">  
          {advantages.map((advantage, index) => (  
            <motion.div  
              key={index}  
              initial={{ opacity: 0, y: 20 }}  
              whileInView={{ opacity: 1, y: 0 }}  
              transition={{ delay: index * 0.1 }}  
              viewport={{ once: true }}  
              whileHover={{ y: -4, scale: 1.02 }}  
              className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"  
            >  
              <div className="mx-auto mb-4">  
                {advantage.icon}  
              </div>  
              <h3 className="text-xl font-bold text-gray-900 mb-3">{advantage.title}</h3>  
              <p className="text-gray-600 leading-relaxed">{advantage.description}</p>  
            </motion.div>  
          ))}  
        </div>  
      </div>  
    </section>  
  );  
};  

export default WhyUs;