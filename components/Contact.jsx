import React, { useState, useEffect } from 'react';  
import { motion } from 'framer-motion';  
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import '../src/contact-fix.css';  

const Contact = () => {  
  const [formData, setFormData] = useState({  
    name: '',  
    email: '',  
    service: '',  
    message: ''  
  });  
  const [submitted, setSubmitted] = useState(false);  
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});

  // Configuración EmailJS - VALORES CORRECTOS
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_qrka8jm';
  const EMAILJS_CLIENT_CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CLIENT_CONTACT_TEMPLATE_ID || 'template_client_contact_123';
  const EMAILJS_ADMIN_CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_ADMIN_CONTACT_TEMPLATE_ID || 'template_admin_contact_456';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'UssJT6wMM-5zgQK0f';

  // Inicializar EmailJS cuando se monta el componente
  useEffect(() => {
    console.log('🔍 DEBUG - Variables de entorno cargadas:');
    console.log('SERVICE_ID:', EMAILJS_SERVICE_ID);
    console.log('CLIENT_CONTACT_TEMPLATE_ID:', EMAILJS_CLIENT_CONTACT_TEMPLATE_ID);
    console.log('ADMIN_CONTACT_TEMPLATE_ID:', EMAILJS_ADMIN_CONTACT_TEMPLATE_ID);
    console.log('PUBLIC_KEY:', EMAILJS_PUBLIC_KEY ? 'Presente' : 'Ausente');
    
    if (EMAILJS_PUBLIC_KEY) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
      console.log('✅ EmailJS inicializado correctamente');
    } else {
      console.error('❌ Clave pública de EmailJS no encontrada');
    }
  }, [EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_CLIENT_CONTACT_TEMPLATE_ID, EMAILJS_ADMIN_CONTACT_TEMPLATE_ID]);  

  const services = ['Página Web Profesional', 'Tienda Online', 'Publicidad Digital', 'Redes Sociales', 'Dominio y Hosting', 'Proyecto Personalizado'];  

  const handleChange = (e) => {  
    const { name, value } = e.target;  
    setFormData(prev => ({ ...prev, [name]: value }));  
    // Limpiar error al escribir  
    if (errors[name]) {  
      setErrors(prev => ({ ...prev, [name]: '' }));  
    }  
  };  

  const validateForm = () => {  
    const newErrors = {};  
    if (!formData.name.trim()) newErrors.name = 'Nombre requerido';  
    if (!formData.email.trim()) {  
      newErrors.email = 'Email requerido';  
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {  
      newErrors.email = 'Email inválido';  
    }  
    if (!formData.service) newErrors.service = 'Selecciona un servicio';  
    if (!formData.message.trim()) newErrors.message = 'Mensaje requerido';  
    setErrors(newErrors);  
    return Object.keys(newErrors).length === 0;  
  };  

  const handleSubmit = async (e) => {  
    e.preventDefault();  
    if (!validateForm()) return;

    setSending(true);
    setErrors({}); // Limpiar errores previos
    
    // MODO TEMPORAL: Simular envío exitoso mientras configuramos EmailJS
    if (!EMAILJS_SERVICE_ID || !EMAILJS_CLIENT_CONTACT_TEMPLATE_ID || !EMAILJS_ADMIN_CONTACT_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.log('EmailJS no completamente configurado, mostrando mensaje de confirmación temporal');
      console.log('Datos del formulario que se enviarían:', {
        nombre: formData.name,
        email: formData.email,
        servicio: formData.service,
        mensaje: formData.message
      });
      
      // Simular delay de envío
      setTimeout(() => {
        setSubmitted(true);
        setFormData({ name: '', email: '', service: '', message: '' });
        setSending(false);
        
        // Mostrar mensaje informativo en consola
        console.log('🔧 CONFIGURACIÓN NECESARIA:');
        console.log('1. Ve a https://dashboard.emailjs.com/admin');
        console.log('2. Crea una cuenta o inicia sesión');
        console.log('3. Crea un nuevo servicio de email');
        console.log('4. Crea cuatro templates: cliente reserva, cliente contacto, admin reserva, admin contacto');
        console.log('5. Obtén tu Public Key');
        console.log('6. Actualiza el archivo .env con los nuevos valores');
        
        setTimeout(() => setSubmitted(false), 8000);
      }, 2000);
      
      return;
    }
    
    try {
      console.log('🚀 Enviando notificaciones por email...');

      // Preparar datos para email de confirmación al CLIENTE
      const clientEmailParams = {
        to_name: formData.name,
        to_email: formData.email,
        service_type: formData.service,
        client_message: formData.message,
        client_phone: 'No proporcionado',
        appointment_date: 'Contacto general',
        appointment_time: 'No aplica',
        reply_to: 'digitalflow.esp@gmail.com'
      };

      // Preparar datos para notificación al ADMINISTRADOR
      const adminEmailParams = {
        client_name: formData.name,
        client_email: formData.email,
        client_phone: 'No proporcionado',
        service_type: formData.service,
        client_message: formData.message,
        appointment_date: 'Contacto general',
        appointment_time: 'No aplica',
        to_email: 'digitalflow.esp@gmail.com',
        reply_to: formData.email
      };

      console.log('📧 Enviando confirmación al cliente:', formData.email);
      console.log('📧 Enviando notificación al administrador: digitalflow.esp@gmail.com');

      // Enviar email de confirmación al cliente
      const clientResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CLIENT_CONTACT_TEMPLATE_ID,
        clientEmailParams,
        EMAILJS_PUBLIC_KEY
      );
      console.log('✅ Email de confirmación enviado al cliente:', clientResult);

      // Enviar notificación al administrador
      const adminResult = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_ADMIN_CONTACT_TEMPLATE_ID,
        adminEmailParams,
        EMAILJS_PUBLIC_KEY
      );
      console.log('✅ Notificación enviada al administrador:', adminResult);

      console.log('🎉 Ambos emails enviados exitosamente');
      setSubmitted(true);
      setFormData({ name: '', email: '', service: '', message: '' });
      
      setTimeout(() => setSubmitted(false), 5000);
      
    } catch (error) {
      console.error('Error detallado enviando email:', error);
      
      let errorMessage = 'Error al enviar el mensaje. ';
      
      if (error.text) {
        errorMessage += `Detalles: ${error.text}`;
      } else if (error.message) {
        errorMessage += `Detalles: ${error.message}`;
      } else {
        errorMessage += 'Intenta de nuevo.';
      }
      
      setErrors({ submit: errorMessage });
    } finally {
      setSending(false);
    }
  };  

  return (  
    <section id="contact" className="py-16 bg-gradient-to-b from-blue-50 to-indigo-100">  
      <div className="container mx-auto px-4 max-w-6xl">  
        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          className="text-center mb-12"  
        >  
          <h2 className="text-3xl font-bold text-gray-900 mb-4">¡Hablemos de Tu Proyecto!</h2>  
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Cuéntanos tu idea y te respondemos en 24h con un plan personalizado. Sin compromiso.</p>  
        </motion.div>  

        <div className="grid md:grid-cols-2 gap-12 items-start">  
          {/* Info de Contacto */}  
          <motion.div  
            initial={{ opacity: 0, x: -20 }}  
            whileInView={{ opacity: 1, x: 0 }}  
            viewport={{ once: true }}  
            className="space-y-6 flex flex-col justify-center h-full"  
          >  
            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-xl shadow-md mx-auto md:mx-0 w-full max-w-md">  
              <Mail className="w-8 h-8 text-blue-500 flex-shrink-0" />  
              <div className="text-center md:text-left">  
                <h3 className="font-semibold text-gray-900">Email</h3>  
                <p className="text-gray-600">DigitalFlow.esp@gmail.com</p>  
              </div>  
            </div>  
            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-xl shadow-md mx-auto md:mx-0 w-full max-w-md">  
              <Phone className="w-8 h-8 text-green-500 flex-shrink-0" />  
              <div className="text-center md:text-left">  
                <h3 className="font-semibold text-gray-900">Teléfono</h3>  
                <p className="text-gray-600">+34 692 51 80 29</p>  
              </div>  
            </div>  
            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-xl shadow-md mx-auto md:mx-0 w-full max-w-md">  
              <MapPin className="w-8 h-8 text-purple-500 flex-shrink-0" />  
              <div className="text-center md:text-left">  
                <h3 className="font-semibold text-gray-900">Ubicación</h3>  
                <p className="text-gray-600">España (Disponible remoto)</p>  
              </div>  
            </div>  
          </motion.div>  

          {/* Formulario */}  
          <motion.div  
            initial={{ opacity: 0, x: 20 }}  
            whileInView={{ opacity: 1, x: 0 }}  
            viewport={{ once: true }}  
            className="bg-white p-8 rounded-xl shadow-lg"  
          >  
            {submitted ? (  
              <motion.div  
                initial={{ scale: 0.9, opacity: 0 }}  
                animate={{ scale: 1, opacity: 1 }}  
                className="text-center py-8"  
              >  
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />  
                <h3 className="text-2xl font-bold text-green-600 mb-3">¡Mensaje Recibido!</h3>  
                <p className="text-gray-600 mb-2">
                  {EMAILJS_SERVICE_ID ? 
                    'Tu mensaje ha sido enviado directamente a nuestro email.' :
                    'Tu mensaje ha sido registrado correctamente. Sistema en configuración.'
                  }
                </p>
                <p className="text-gray-500 text-sm">
                  {EMAILJS_SERVICE_ID ? 
                    'Te responderemos en las próximas 24 horas. ¡Gracias por contactarnos!' :
                    'Pronto tendremos el sistema de email totalmente configurado. ¡Gracias por tu paciencia!'
                  }
                </p>
                {!EMAILJS_SERVICE_ID && (
                  <p className="text-blue-600 text-xs mt-2 bg-blue-50 p-2 rounded">
                    💡 Los datos se mostraron en la consola del navegador (F12)
                  </p>
                )}
                <motion.button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-blue-500 hover:text-blue-700 font-medium transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Enviar otro mensaje
                </motion.button>
              </motion.div>  
            ) : (  
              <form onSubmit={handleSubmit} className="space-y-4">  
                <div>  
                  <input  
                    type="text"  
                    name="name"  
                    placeholder="Tu Nombre Completo"  
                    value={formData.name}  
                    onChange={handleChange}  
                    className="contact-form-field"
                    autoComplete="name"
                    style={{ 
                      backgroundColor: '#ffffff !important', 
                      color: '#1f2937 !important',
                      background: 'white !important',
                      WebkitBoxShadow: '0 0 0 30px white inset !important',
                      WebkitTextFillColor: '#1f2937 !important'
                    }}
                    required  
                  />  
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}  
                </div>  
                <div>  
                  <input  
                    type="email"  
                    name="email"  
                    placeholder="Tu Email"  
                    value={formData.email}  
                    onChange={handleChange}  
                    className="contact-form-field"
                    autoComplete="email"
                    style={{ 
                      backgroundColor: '#ffffff !important', 
                      color: '#1f2937 !important',
                      background: 'white !important',
                      WebkitBoxShadow: '0 0 0 30px white inset !important',
                      WebkitTextFillColor: '#1f2937 !important'
                    }}
                    required  
                  />  
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}  
                </div>  
                <div>  
                  <select  
                    name="service"  
                    value={formData.service}  
                    onChange={handleChange}  
                    className="contact-form-field"
                    style={{ 
                      backgroundColor: '#ffffff !important', 
                      color: '#1f2937 !important',
                      background: 'white !important'
                    }}
                    required  
                  >  
                    <option value="">Selecciona un Servicio</option>  
                    {services.map((service, i) => (  
                      <option key={i} value={service}>{service}</option>  
                    ))}  
                  </select>  
                  {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}  
                </div>  
                <div>  
                  <textarea  
                    name="message"  
                    placeholder="Describe tu Proyecto o Idea"  
                    rows="4"  
                    value={formData.message}  
                    onChange={handleChange}  
                    className="contact-form-field"
                    style={{ 
                      backgroundColor: '#ffffff !important', 
                      color: '#1f2937 !important',
                      background: 'white !important',
                      resize: 'vertical'
                    }}
                    required  
                  ></textarea>  
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}  
                </div>  
                <motion.button  
                  whileHover={{ scale: sending ? 1 : 1.02 }}  
                  whileTap={{ scale: sending ? 1 : 0.98 }}  
                  type="submit"
                  disabled={sending}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg transition-all ${
                    sending 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl'
                  }`}
                >  
                  {sending ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />  
                      Enviar Mensaje
                    </>
                  )}
                </motion.button>
                
                {/* Mostrar errores de envío */}
                {errors.submit && (
                  <div className="flex items-center gap-2 text-red-500 text-sm mt-2">
                    <AlertCircle className="w-4 h-4" />
                    {errors.submit}
                  </div>
                )}  
              </form>  
            )}  
          </motion.div>  
        </div>  
      </div>  
    </section>  
  );  
};  

export default Contact;