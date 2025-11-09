import React from 'react';  
import { motion } from 'framer-motion';  
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';  

const Footer = () => {  
  const socials = [  
    { icon: <Twitter size={20} className="text-blue-400" />, href: 'https://twitter.com/digitalflow_dev' },  
    { icon: <Linkedin size={20} className="text-blue-600" />, href: 'https://linkedin.com/company/digitalflow' },  
    { icon: <Instagram size={20} className="text-pink-500" />, href: 'https://instagram.com/digitalflow.studio' },  
    { icon: <Mail size={20} className="text-gray-600" />, href: 'mailto:sebasteal.esp@gmail.com' }  
  ];  

  const quickLinks = [  
    { href: '#services', text: 'Servicios' },  
    { href: '#why-us', text: 'Por qué nosotros' },  
    { href: '#contact', text: 'Contacto' }  
  ];  

  return (  
    <footer className="bg-gray-900 text-white py-12">  
      <div className="container mx-auto px-4 max-w-6xl">  
        <div className="grid md:grid-cols-4 gap-8">  
          {/* Logo y Descripción */}  
          <motion.div  
            initial={{ opacity: 0, y: 20 }}  
            whileInView={{ opacity: 1, y: 0 }}  
            viewport={{ once: true }}  
            className="col-span-2 md:col-span-1"  
          >  
            <div className="text-2xl font-bold text-blue-400 mb-4">DigitalFlow</div>  
            <p className="text-gray-300 text-sm leading-relaxed">Creamos experiencias digitales que fluyen perfectamente. Tu socio tecnológico para el éxito online.</p>  
          </motion.div>  

          {/* Enlaces Rápidos */}  
          <motion.div  
            initial={{ opacity: 0, y: 20 }}  
            whileInView={{ opacity: 1, y: 0 }}  
            viewport={{ once: true }}  
            transition={{ delay: 0.1 }}  
            className="col-span-2 md:col-span-1"  
          >  
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>  
            <ul className="space-y-2">  
              {quickLinks.map((link, i) => (  
                <li key={i}>  
                  <a href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">  
                    {link.text}  
                  </a>  
                </li>  
              ))}  
            </ul>  
          </motion.div>  

          {/* Socials */}  
          <motion.div  
            initial={{ opacity: 0, y: 20 }}  
            whileInView={{ opacity: 1, y: 0 }}  
            viewport={{ once: true }}  
            transition={{ delay: 0.2 }}  
            className="col-span-2 md:col-span-1 text-center"  
          >  
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>  
            <div className="flex space-x-4 justify-center">  
              {socials.map((social, i) => (  
                <motion.a  
                  key={i}  
                  href={social.href}  
                  target="_blank"  
                  rel="noopener noreferrer"  
                  whileHover={{ scale: 1.2, rotate: 5 }}  
                  className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"  
                >  
                  {social.icon}  
                </motion.a>  
              ))}  
            </div>  
          </motion.div>  

          {/* Newsletter Funcional */}  
          <NewsletterSubscription />
          
        </div>  

        <hr className="my-8 border-gray-700" />  

        <div className="text-center text-gray-300 text-sm">  
          <p>&copy; 2024 DigitalFlow. Todos los derechos reservados. | Creado con ❤️ para el futuro digital</p>  
        </div>  
      </div>  
    </footer>  
  );  
};  

// Componente Newsletter Funcional
const NewsletterSubscription = () => {
  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validar email
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Por favor ingresa un email válido');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Usar EmailJS para notificar suscripción
      const templateParams = {
        subscriber_email: email,
        subscription_date: new Date().toLocaleDateString('es-ES'),
        to_name: 'Edgar',
        message: `Nueva suscripción al newsletter de ${email}`
      };

      // Aquí puedes usar EmailJS si quieres recibir notificaciones
      // await emailjs.send('service_qrka8jm', 'newsletter_template', templateParams, 'UssJT6wMM-5zgQK0f');
      
      console.log('Nueva suscripción:', email);
      setIsSubscribed(true);
      setEmail('');
      
      // Resetear después de 5 segundos
      setTimeout(() => setIsSubscribed(false), 5000);
      
    } catch (error) {
      console.error('Error en suscripción:', error);
      setError('Error al suscribirse. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubscribed) {
    return (
      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        whileInView={{ opacity: 1, y: 0 }}  
        viewport={{ once: true }}  
        className="col-span-4 md:col-span-1 text-center"  
        transition={{ delay: 0.3 }}  
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="bg-green-600 rounded-lg p-4"
        >
          <h4 className="text-lg font-semibold mb-2">¡Suscrito!</h4>
          <p className="text-green-100 text-sm">Gracias por suscribirte a nuestros tips de growth.</p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div  
      initial={{ opacity: 0, y: 20 }}  
      whileInView={{ opacity: 1, y: 0 }}  
      viewport={{ once: true }}  
      className="col-span-4 md:col-span-1 text-center"  
      transition={{ delay: 0.3 }}  
    >  
      <h4 className="text-lg font-semibold mb-4">Suscríbete</h4>  
      <p className="text-gray-300 text-sm mb-4">Recibe tips de digital growth.</p>  
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex gap-2">  
          <input  
            type="email"  
            placeholder="Hola.correo@gmail.com"  
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 p-2 rounded text-black text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"  
            disabled={isSubmitting}
          />  
          <button 
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors text-sm disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center gap-1"
          >  
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                <span>...</span>
              </>
            ) : (
              'Go'
            )}
          </button>  
        </div>
        {error && (
          <p className="text-red-400 text-xs">{error}</p>
        )}
      </form>
    </motion.div>
  );
};  

export default Footer;