import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { Code, ShoppingCart, Smartphone, Share2, Shield, Megaphone, HardDrive, Globe, TrendingUp, RotateCw, Settings, Check, Play } from 'lucide-react';  

const Services = () => {  
  const [flippedCards, setFlippedCards] = useState({});  
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);  

  const services = [  
    {  
      icon: Settings,  
      title: 'Proyectos Personalizados',  
      keywords: 'Tu idea hecha realidad • Solución única para tu negocio • Soporte completo',  
      details: [  
        'Escuchamos tu idea y la convertimos en realidad digital',  
        'Creamos exactamente lo que necesitas, no plantillas genéricas',  
        'Te enseñamos a usar todo y te acompañamos después del lanzamiento'  
      ]
    },  
    {  
      icon: Code,  
      title: 'Página Web Profesional',  
      keywords: 'Sitio web moderno • Fácil de usar • Optimizado SEO • Lanzamiento rápido',  
      details: [  
        'Diseñamos tu página web moderna que refleje tu marca',  
        'Funciona perfectamente en computadoras y celulares',  
        'Optimizada para que tus clientes te encuentren en Google'  
      ]
    },  
    {  
      icon: ShoppingCart,  
      title: 'Tienda Online Completa',  
      keywords: 'Vende online 24/7 • Pagos seguros • Control de inventario • Envíos automáticos',  
      details: [  
        'Tu tienda online lista para vender: productos, precios y fotos',  
        'Tus clientes pagan seguro con tarjeta, PayPal o transferencia',  
        'Controlas stock, facturas automáticas y seguimiento de envíos'  
      ]
    },  
    {  
      icon: Smartphone,  
      title: '100% Responsive',  
      keywords: 'Celular • Tablet • Computadora • Carga rápido • Fácil de usar',  
      details: [  
        'Tu página se ve perfecta en celulares, tablets y computadoras',  
        'Carga súper rápido para que no pierdas clientes impacientes',  
        'Botones grandes y fáciles de tocar en cualquier dispositivo'  
      ]
    },  
    {  
      icon: Share2,  
      title: 'Redes Sociales',  
      keywords: 'Instagram • Facebook • Contenido atractivo • Más seguidores • Más ventas',  
      details: [  
        'Creamos y configuramos tus perfiles en Instagram y Facebook',  
        'Publicamos contenido atractivo que genera más seguidores',  
        'Analizamos qué funciona mejor para crecer tu audiencia'  
      ]
    },  
    {  
      icon: Shield,  
      title: 'Buena Reputación Online',  
      keywords: 'Más reseñas positivas • Respuestas rápidas • Apareces mejor en Google',  
      details: [  
        'Te ayudamos a conseguir más reseñas de 5 estrellas',  
        'Respondemos profesionalmente a comentarios negativos',  
        'Tu negocio aparece mejor en búsquedas locales de Google'  
      ]
    },  
    {  
      icon: Megaphone,  
      title: 'Publicidad que Funciona',  
      keywords: 'Anuncios en Google • Facebook • Emails a clientes • Más ventas garantizadas',  
      details: [  
        'Creamos anuncios efectivos en Google y Facebook para traer clientes',  
        'Enviamos emails promocionales a tus clientes anteriores',  
        'Medimos todo para asegurar que cada peso invertido trae resultados'  
      ]
    },  
    {
      icon: HardDrive,
      title: 'Soporte Técnico Completo',  
      keywords: 'Arreglamos problemas • Respaldo de información • Antivirus • Ayuda remota',  
      details: [  
        'Solucionamos cualquier problema técnico que tengas',  
        'Hacemos copias de seguridad automáticas de toda tu información',  
        'Protegemos tus equipos con antivirus y actualizaciones'  
      ]
    },  
    {  
      icon: Globe,  
      title: 'Dominio y Hosting Confiable',  
      keywords: 'Tu nombre en internet • Página siempre disponible • Certificado de seguridad',  
      details: [  
        'Registramos tu nombre en internet (tunegocio.com) por ti',  
        'Tu página web está disponible 24/7 sin caídas',  
        'Incluye certificado de seguridad para que confíen en ti'  
      ]
    }  
  ];  

  const promotion = {  
    title: 'Paquete Emprendedor: Tu Negocio Online Completo',  
    subtitle: 'Página Web + Redes Sociales + Dominio + 3 meses de soporte',  
    description: 'Perfecto para empezar: Página web profesional, redes sociales configuradas, dominio gratis por 1 año, hosting incluido, logotipo básico. Todo listo en 3 semanas.',  
    benefits: ['Página web profesional responsive', 'Configuración Instagram y Facebook', 'Dominio .com gratis por 1 año', '3 meses de soporte técnico incluido'],  
    cta: 'Consultación Gratis'  
  };

  const toggleVideo = (e) => {  
    e.stopPropagation();  
    setIsVideoPlaying(!isVideoPlaying);  
  };  

  // Mock SVG ilustración mujer en escritorio (basado en imagen 2; en prod usa real)  
  const WomanIllustration = () => (  
    <svg viewBox="0 0 200 200" className="w-40 h-40 md:w-64 md:h-64 mr-0 md:mr-8">  
      <circle cx="100" cy="100" r="80" fill="#3b82f6" /> {/* Mujer estilizada en blue-500 */}  
      <rect x="80" y="120" width="40" height="60" fill="#1f2937" rx="10" /> {/* Escritorio */}  
      <circle cx="90" cy="130" r="25" fill="#fbbf24" /> {/* Pantalla */}  
      <path d="M100 50 Q120 100 90 150" stroke="#374151" strokeWidth="4" fill="none" /> {/* Brazo apuntando */}  
    </svg>  
  );  

  const toggleFlip = (title) => {  
    setFlippedCards(prev => ({ ...prev, [title]: !prev[title] }));  
  };  

  return (  
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">  
      <div className="container mx-auto px-4">  
        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          className="text-center mb-16"  
        >  
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>  
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-7 pb-8">Hacemos que tu negocio crezca online. Cada servicio está diseñado para traerte más clientes y aumentar tus ventas.</p>  
        </motion.div>  

        {/* Grid de Servicios (3x3 como imagen 1, altura fija para uniformidad) */}  
        <div className="grid md:grid-cols-3 gap-6 mb-16">  
          {services.map((service, index) => {  
            const isFlipped = flippedCards[service.title];  
            return (  
              <div  
                key={service.title}  
                className="relative" // Contenedor grid para posición fija  
                style={{ perspective: 1000 }}  
              >  
                <motion.div  
                  className="relative w-full h-80 cursor-pointer overflow-hidden rounded-2xl" // h-80 fija, overflow hidden anti-overlap  
                  onClick={() => toggleFlip(service.title)}  
                  animate={{ rotateY: isFlipped ? 180 : 0 }}  
                  transition={{ duration: 0.6, ease: "easeInOut" }}  
                >  
                  {/* Frente - z-index alto para estar arriba */}  
                  <motion.div  
                    className="absolute inset-0 w-full h-full bg-white shadow-md hover:shadow-lg border border-blue-100 flex flex-col z-10"  
                    style={{   
                      backfaceVisibility: 'hidden',   
                      WebkitBackfaceVisibility: 'hidden'  
                    }}  
                    initial={false}  
                    animate={{   
                      rotateY: isFlipped ? 90 : 0,  
                      zIndex: isFlipped ? 1 : 10 // Baja z al flip  
                    }}  
                    transition={{ duration: 0.3 }} // Más rápido para entrada  
                  >  
                    <div className="flex-1 flex flex-col justify-center items-center p-4 text-center">  
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-3 flex-shrink-0">  
                        <service.icon className="w-6 h-6 text-white" />  
                      </div>  
                      <h3 className="text-xl font-bold text-gray-900 mb-2 flex-shrink-0">{service.title}</h3>  
                      <p className="text-gray-600 text-sm leading-tight px-2 mb-3">{service.keywords}</p>
                    </div>  
                    <div className="p-4">  
                      <button className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">  
                        Ver Más  
                      </button>  
                    </div>  
                  </motion.div>  

                  {/* Reverso - sin scaleX en contenedor, wrapper interno para texto */}  
                  <motion.div  
                    className="absolute inset-0 w-full h-full bg-blue-50 shadow-md border border-blue-200 flex flex-col z-0"  
                    style={{   
                      backfaceVisibility: 'hidden',   
                      WebkitBackfaceVisibility: 'hidden',  
                      transformStyle: 'preserve-3d'  
                    }}  
                    initial={false}  
                    animate={{   
                      rotateY: isFlipped ? 0 : -90,  
                      zIndex: isFlipped ? 10 : 1 // Sube z al flip  
                    }}  
                    transition={{ duration: 0.3 }}  
                  >  
                    {/* Wrapper para enderezar texto sin mirroring */}  
                    <div   
                      className="flex flex-col justify-between h-full p-4"   
                      style={{ transform: 'scaleX(-1)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}  
                    >  
                      <div className="flex-1 overflow-y-auto pr-4"> {/* pr-4 para compensar scale */}  
                        <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{service.title}</h3>  
                        <ul className="space-y-1 text-sm text-gray-700">  
                          {service.details.map((detail, i) => (  
                            <li key={i} className="flex items-start gap-2">  
                              <TrendingUp className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />  
                              <span className="leading-tight">{detail}</span>  
                            </li>  
                          ))}  
                        </ul>  
                      </div>  
                      <button   
                        onClick={(e) => { e.stopPropagation(); toggleFlip(service.title); }}  
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"  
                      >  
                        <RotateCw className="w-4 h-4" />  
                        Volver  
                      </button>  
                    </div>  
                  </motion.div>  
                </motion.div>  
              </div>  
            );  
          })}  
        </div>  

        {/* Banner Promocional (inspirado en imagen 2) */}  
        <motion.div  
          initial={{ opacity: 0, scale: 0.95 }}  
          whileInView={{ opacity: 1, scale: 1 }}  
          viewport={{ once: true }}  
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-3xl p-6 md:p-12 mb-16 flex flex-col md:flex-row items-center gap-6"  
        >  
          <div className="flex-shrink-0">  
            <WomanIllustration />  
          </div>  
          <div className="text-center md:text-left">  
            <h3 className="text-2xl font-bold mb-2">{promotion.title}</h3>  
            <p className="text-blue-100 mb-4 leading-relaxed">{promotion.subtitle}</p>  
            <p className="text-sm mb-4">{promotion.description}</p>  
            <div className="grid md:grid-cols-2 gap-2 mb-4 text-left">  
              {promotion.benefits.map((benefit, index) => (  
                <div key={index} className="flex items-center gap-2">  
                  <TrendingUp className="w-4 h-4" />  
                  <span className="text-sm">{benefit}</span>  
                </div>  
              ))}  
            </div>  
            <a href="#contact" className="inline-block bg-white text-blue-500 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">  
              {promotion.cta}  
            </a>  
          </div>  
        </motion.div>  

        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          className="text-center mt-8"  
        >  
          <h4 className="text-xl font-semibold text-gray-700 mb-4">¿Listo para potenciar tu empresa?</h4>  
          <a href="#contact" className="inline-block bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">  
            Contactar Ahora  
          </a>  
        </motion.div>  
      </div>  
    </section>  
  );  
};  

export default Services;