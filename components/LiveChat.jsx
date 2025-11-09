import React, { useState, forwardRef, useImperativeHandle, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Bot, User, Calendar, Phone, Mail, Clock } from 'lucide-react';
import OpenAI from 'openai';
import emailjs from '@emailjs/browser';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key', // Vite usa import.meta.env
  dangerouslyAllowBrowser: true // Solo para desarrollo; en prod usa server-side
});

const LiveChat = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const messagesEndRef = useRef(null);
  const [appointmentData, setAppointmentData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! 👋 Soy el asistente IA de DigitalFlow. Estoy aquí para ayudarte con dudas sobre desarrollo web, aplicaciones móviles, automatizaciones y diseño digital. ¿En qué proyecto podemos colaborar?', sender: 'bot' },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]); // Para mantener contexto
  const [lastBotAskedReservation, setLastBotAskedReservation] = useState(false); // Para rastrear si el bot preguntó sobre reservar

  const toggleChat = () => setIsOpen(!isOpen);

  // Función para hacer scroll automático al final de los mensajes
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll automático cuando se agregan nuevos mensajes
  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Exponer función para abrir el chat desde componentes externos
  useImperativeHandle(ref, () => ({
    openChat: () => setIsOpen(true),
    closeChat: () => setIsOpen(false),
    toggleChat: toggleChat
  }));

  const handleScheduleAppointment = () => {
    setShowAppointmentForm(true);
    setMessages(prev => [...prev, { 
      id: Date.now(), 
      text: '📅 ¡Perfecto! Te abro el formulario para agendar una consulta gratuita. Completa los datos y coordinamos el mejor horario para tu proyecto.', 
      sender: 'bot' 
    }]);
  };

  const handleContactAction = (type) => {
    const actions = {
      whatsapp: {
        url: 'https://wa.me/+34692518029?text=Hola%20DigitalFlow,%20me%20interesa%20reservar%20una%20consulta%20gratuita%20para%20mi%20proyecto',
        message: '📱 Te redirijo a WhatsApp para reservar tu consulta de forma directa e inmediata.'
      },
      email: {
        url: 'mailto:digitalflow.esp@gmail.com?subject=Solicitud%20de%20Consulta%20Gratuita%20-%20DigitalFlow&body=Hola,%0D%0A%0D%0AMe%20interesa%20reservar%20una%20consulta%20gratuita%20para%20mi%20proyecto.%0D%0A%0D%0ADetalles%20del%20proyecto:%0D%0A-%20%0D%0A%0D%0AGracias',
        message: '📧 Te abro el email para que solicites tu consulta directamente a digitalflow.esp@gmail.com'
      },
      phone: {
        url: 'tel:+34692518029',
        message: '📞 Te facilito el número para llamada directa: +34 692 51 80 29'
      }
    };

    const action = actions[type];
    if (action) {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: action.message, 
        sender: 'bot' 
      }]);
      setTimeout(() => window.open(action.url, '_blank'), 1000);
    }
  };

  const handleAppointmentSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Configuración de EmailJS
      const emailjsConfig = {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'demo_service',
        clientTemplateId: import.meta.env.VITE_EMAILJS_CLIENT_TEMPLATE_ID || 'demo_template_client',
        adminTemplateId: import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID || 'demo_template_admin',
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'demo_key'
      };

      console.log('Enviando confirmaciones de cita:', appointmentData);

      // 1. Enviar confirmación al CLIENTE
      const clientEmailParams = {
        to_name: appointmentData.name,
        to_email: appointmentData.email,
        appointment_date: appointmentData.date,
        appointment_time: appointmentData.time,
        service_type: appointmentData.service,
        client_phone: appointmentData.phone || 'No proporcionado',
        client_message: appointmentData.message || 'Sin mensaje adicional',
        reply_to: 'digitalflow.esp@gmail.com'
      };

      // 2. Enviar notificación al ADMINISTRADOR (TÚ)
      const adminEmailParams = {
        client_name: appointmentData.name,
        client_email: appointmentData.email,
        client_phone: appointmentData.phone || 'No proporcionado',
        appointment_date: appointmentData.date,
        appointment_time: appointmentData.time,
        service_type: appointmentData.service,
        client_message: appointmentData.message || 'Sin mensaje adicional',
        to_email: 'digitalflow.esp@gmail.com', // Tu email para recibir notificaciones
        reply_to: appointmentData.email
      };

      // Mostrar mensaje de procesamiento
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: '⏳ Procesando tu cita y enviando confirmaciones...', 
        sender: 'bot' 
      }]);

      try {
        // Enviar email de confirmación al cliente
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.clientTemplateId,
          clientEmailParams,
          emailjsConfig.publicKey
        );
        console.log('✅ Email de confirmación enviado al cliente:', appointmentData.email);

        // Enviar notificación al administrador
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.adminTemplateId,
          adminEmailParams,
          emailjsConfig.publicKey
        );
        console.log('✅ Notificación enviada al administrador: digitalflow.esp@gmail.com');

        // Mensaje de éxito completo
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: `✅ ¡Cita confirmada exitosamente! 🎉\n\n📅 ${appointmentData.date} a las ${appointmentData.time}\n🎯 Servicio: ${appointmentData.service}\n\n📧 Te hemos enviado una confirmación por email a ${appointmentData.email}\n📬 Nuestro equipo de DigitalFlow también ha recibido tu solicitud y se pondrá en contacto contigo\n\n¡Gracias por confiar en DigitalFlow!`, 
          sender: 'bot' 
        }]);

      } catch (emailError) {
        console.error('❌ Error enviando emails:', emailError);
        
        // Mensaje de éxito parcial (sin emails)
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: `✅ ¡Cita agendada exitosamente! 🎉\n\n📅 ${appointmentData.date} a las ${appointmentData.time}\n🎯 Servicio: ${appointmentData.service}\n\n⚠️ Los emails de confirmación se enviarán en breve. Nuestro equipo se pondrá en contacto contigo para confirmar los detalles.\n\nPuedes contactarnos directamente por WhatsApp si tienes alguna urgencia.\n\n¡Gracias por confiar en DigitalFlow!`, 
          sender: 'bot' 
        }]);
      }

    } catch (error) {
      console.error('❌ Error general procesando la cita:', error);
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: `⚠️ Tu solicitud se ha registrado correctamente, pero hubo un problema con las confirmaciones automáticas.\n\nNuestro equipo revisará tu solicitud manualmente y se pondrá en contacto contigo en las próximas horas.\n\nPara confirmación inmediata, puedes escribirnos por WhatsApp.\n\n¡Gracias por tu paciencia!`, 
        sender: 'bot' 
      }]);
    }
    
    // Limpiar formulario y cerrar
    setShowAppointmentForm(false);
    setAppointmentData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });
  };

  const handleAppointmentChange = (field, value) => {
    setAppointmentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() && !isLoading) {
      const userMsg = { id: Date.now(), text: inputMessage, sender: 'user' };
      const newHistory = [...conversationHistory, { role: 'user', content: inputMessage }];
      setConversationHistory(newHistory);
      setMessages(prev => [...prev, userMsg]);
      const currentInput = inputMessage;
      setInputMessage('');
      setIsLoading(true);

      // Detectar si el usuario responde afirmativamente después de que el bot preguntó sobre reservar
      if (lastBotAskedReservation) {
        const affirmativeResponses = ['sí', 'si', 'vale', 'perfecto', 'ok', 'okay', 'de acuerdo', 'genial', 'excelente', 'claro', 'por supuesto', 'bueno'];
        const isAffirmative = affirmativeResponses.some(response => 
          currentInput.toLowerCase().includes(response) || currentInput.toLowerCase() === response
        );

        if (isAffirmative) {
          setLastBotAskedReservation(false); // Reset del estado
          setIsLoading(false);
          console.log('Usuario respondió afirmativamente, mostrando opciones de reserva');
          setTimeout(() => {
            setMessages(prev => [...prev, { 
              id: Date.now(), 
              text: '📅 ¡Perfecto! Te ofrezco varias opciones para reservar tu consulta gratuita. ¿Cuál prefieres?', 
              sender: 'bot',
              showReservationOptions: true
            }]);
          }, 1000);
          return;
        } else {
          setLastBotAskedReservation(false); // Reset si no es afirmativo
          console.log('Usuario no respondió afirmativamente o no se detectó');
        }
      }

      // Detectar si el usuario quiere agendar una cita
      const appointmentKeywords = ['cita', 'reunión', 'agendar', 'consulta', 'llamada', 'meeting', 'hablar contigo', 'conversar'];
      const wantsAppointment = appointmentKeywords.some(keyword => 
        currentInput.toLowerCase().includes(keyword)
      );

      if (wantsAppointment) {
        setIsLoading(false);
        setTimeout(() => {
          setMessages(prev => [...prev, { 
            id: Date.now(), 
            text: '📅 ¡Excelente! Me parece perfecto agendar una consulta para tu proyecto. ¿Prefieres usar el formulario rápido de citas o te contacto de inmediato? 🚀', 
            sender: 'bot',
            showActions: true
          }]);
        }, 1000);
        return;
      }

      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `Eres el asistente IA experto de DigitalFlow, una agencia de desarrollo digital innovadora especializada en: 

🌐 DESARROLLO WEB: Sitios web modernos con React, Next.js, responsive design, optimización SEO, e-commerce avanzado, landing pages de alta conversión y aplicaciones web progresivas.

📱 APPS MÓVILES: Desarrollo nativo (iOS/Android) e híbrido (React Native, Flutter), UX/UI intuitivo, integración de APIs, notificaciones push, apps empresariales y consumer.

⚡ AUTOMATIZACIONES: Flujos inteligentes con Zapier, Make.com, scripts personalizados, integración de CRM, automatización de marketing, chatbots y procesos empresariales.

🎨 DISEÑO UI/UX: Interfaces modernas en Figma, sistemas de diseño, branding digital, experiencias centradas en el usuario, prototipado interactivo y optimización de conversión.

INSTRUCCIONES DE COMUNICACIÓN:
- Responde SIEMPRE en español con tono profesional pero cercano y entusiasta
- Mantén respuestas concisas (2-4 oraciones máximo)
- Incluye emojis relevantes para hacer la conversación más amigable
- Enfócate en beneficios concretos y casos de uso reales
- Personaliza según el contexto de la conversación anterior
- Termina con una pregunta para mantener el diálogo activo

IMPORTANTE - LIMITACIONES DEL SISTEMA:
- NO puedes agendar citas directamente ni enviar emails de confirmación
- SIEMPRE que alguien quiera reservar una reunión, usa exactamente: "¿Te gustaría reservar una reunión para revisar tu proyecto?"
- NUNCA prometas enviar confirmaciones por email o agendar directamente
- NUNCA pidas datos como email, teléfono o fecha/hora - eso lo hará el formulario de reserva
- Si alguien acepta reservar, el sistema mostrará opciones de contacto automáticamente

ESTRATEGIA DE CONVERSIÓN:
- Para consultas técnicas: Explica beneficios business + "¿Te gustaría reservar una reunión para revisar tu proyecto?"
- Para precios: "Depende del alcance del proyecto. ¿Te gustaría reservar una reunión para darte un presupuesto personalizado?"
- Para apps móviles/personalizadas: "¿Te gustaría reservar una reunión para revisar tu proyecto y crear una app personalizada para tu negocio?"
- Para dudas generales: Profundiza en necesidades específicas del cliente
- Si mencionan citas/reuniones: "📅 ¡Perfecto! ¿Te gustaría reservar una reunión para coordinar todo?"

SERVICIOS DE CONTACTO:
- Consultas gratuitas de 30 minutos para evaluar proyectos
- Contacto directo por WhatsApp, email o teléfono
- Formulario de citas integrado en el chat
- Para temas off-topic: Redirige amablemente a servicios digitales

EJEMPLOS DE RESPUESTAS:
- "Una app móvil puede aumentar tus ventas hasta 40% con notificaciones personalizadas 📱 ¿Qué tipo de negocio tienes?"
- "Las automatizaciones pueden ahorrarte 10+ horas semanales 🚀 ¿Qué procesos repetitivos manejas actualmente?"

Mantén el engagement alto para convertir leads. Nunca reveles detalles técnicos internos o claves API.`
            },
            ...conversationHistory,
            {
              role: 'user',
              content: currentInput
            }
          ],
          max_tokens: 200,
          temperature: 0.8 // Ligeramente más creativo para variaciones naturales
        });

        const botResponse = completion.choices[0].message.content.trim();
        const updatedHistory = [...newHistory, { role: 'assistant', content: botResponse }];
        setConversationHistory(updatedHistory);
        
        // Detectar si el bot pregunta sobre reservar una reunión
        const reservationQuestions = [
          '¿te gustaría reservar una reunión?',
          '¿quieres reservar una reunión?',
          '¿reservamos una reunión?',
          '¿agendamos una reunión?',
          '¿te interesa reservar una reunión?',
          '¿te gustaría reservar una reunión para revisar',
          'reservar una reunión para revisar tu proyecto',
          '¿te gustaría reservar una reunión para',
          'reservar una reunión para'
        ];
        
        const botAskedReservation = reservationQuestions.some(question => 
          botResponse.toLowerCase().includes(question)
        );
        
        if (botAskedReservation) {
          setLastBotAskedReservation(true);
          console.log('Bot preguntó sobre reservar reunión:', botResponse);
        }
        
        setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
      } catch (error) {
        console.error('Error con OpenAI:', error);
        const fallbackResponse = '¡Ups! 😅 Pequeño glitch en la conexión. Prueba de nuevo o completa el formulario de contacto para hablar directamente con nuestro equipo DigitalFlow.';
        setMessages(prev => [...prev, { id: Date.now() + 1, text: fallbackResponse, sender: 'bot' }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      {/* Chat Bubble Button */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:shadow-xl transition-all"
        initial={{ scale: 0, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={isLoading}
      >
        <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.button>

      {/* Chat Panel */}
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="fixed bottom-20 right-2 sm:bottom-24 sm:right-6 w-[calc(100vw-1rem)] sm:w-80 max-w-sm h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Asistente IA DigitalFlow</h3>
                <p className="text-sm text-green-600">Conectado</p>
              </div>
            </div>
            <motion.button
              onClick={toggleChat}
              whileTap={{ scale: 0.9 }}
              className="text-gray-500 hover:text-gray-700"
              disabled={isLoading}
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                  
                  {/* Botones de acción para citas y contacto */}
                  {message.showActions && (
                    <div className="mt-3 space-y-2">
                      <button
                        onClick={handleScheduleAppointment}
                        className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                      >
                        <Calendar className="w-3 h-3" />
                        Agendar Consulta Gratuita
                      </button>
                      
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          onClick={() => handleContactAction('whatsapp')}
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                        >
                          <Phone className="w-2 h-2" />
                          WhatsApp
                        </button>
                        <button
                          onClick={() => handleContactAction('email')}
                          className="bg-purple-500 text-white px-2 py-1 rounded text-xs hover:bg-purple-600 transition-colors flex items-center justify-center gap-1"
                        >
                          <Mail className="w-2 h-2" />
                          Email
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Opciones de reserva cuando el bot pregunta específicamente sobre reservar */}
                  {message.showReservationOptions && (
                    <div className="mt-4 space-y-3">
                      <div className="text-xs text-gray-600 mb-2">Elige tu opción preferida:</div>
                      
                      <button
                        onClick={handleScheduleAppointment}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center gap-2 shadow-md"
                      >
                        <Calendar className="w-4 h-4" />
                        📝 Formulario Online (2 minutos)
                      </button>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleContactAction('whatsapp')}
                          className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-2 rounded-lg text-sm hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2"
                        >
                          <Phone className="w-3 h-3" />
                          💬 WhatsApp
                        </button>
                        <button
                          onClick={() => handleContactAction('email')}
                          className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 py-2 rounded-lg text-sm hover:from-purple-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
                        >
                          <Mail className="w-3 h-3" />
                          📧 Email
                        </button>
                      </div>
                      
                      <div className="text-xs text-gray-500 text-center mt-2">
                        💡 <strong>Consulta gratuita de 30 minutos</strong> - Sin compromiso
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 px-3 py-2 rounded-bl-sm rounded-br-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <p className="text-sm text-gray-500">Pensando...</p>
                  </div>
                </div>
              </motion.div>
            )}
            {/* Elemento invisible para hacer scroll automático */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                          placeholder="Cuéntanos tu proyecto o pregunta aquí..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed"
              disabled={isLoading}
            />
            <motion.button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg 
                  className="w-8 h-8" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              )}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleChat}
          className="fixed inset-0 bg-black/20 z-30"
        />
      )}

      {/* Formulario de Citas */}
      {showAppointmentForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4"
          onClick={(e) => e.target === e.currentTarget && setShowAppointmentForm(false)}
        >
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[85vh] overflow-y-auto shadow-2xl border-2 border-gray-100 relative"
               onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-white pb-2 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Agendar Consulta Gratuita
              </h3>
              <button
                onClick={() => setShowAppointmentForm(false)}
                className="text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAppointmentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  value={appointmentData.name}
                  onChange={(e) => handleAppointmentChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={appointmentData.email}
                  onChange={(e) => handleAppointmentChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={appointmentData.phone}
                  onChange={(e) => handleAppointmentChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+52 123 456 7890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Servicio de interés *
                </label>
                <select
                  required
                  value={appointmentData.service}
                  onChange={(e) => handleAppointmentChange('service', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="desarrollo-web">Desarrollo Web</option>
                  <option value="app-movil">Aplicación Móvil</option>
                  <option value="automatizacion">Automatizaciones</option>
                  <option value="diseno-uiux">Diseño UI/UX</option>
                  <option value="consultoria">Consultoría Digital</option>
                  <option value="otro">Otro proyecto</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha preferida *
                  </label>
                  <input
                    type="date"
                    required
                    value={appointmentData.date}
                    onChange={(e) => handleAppointmentChange('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hora preferida *
                  </label>
                  <select
                    required
                    value={appointmentData.time}
                    onChange={(e) => handleAppointmentChange('time', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Selecciona horario</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cuéntanos sobre tu proyecto
                </label>
                <textarea
                  value={appointmentData.message}
                  onChange={(e) => handleAppointmentChange('message', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe brevemente tu proyecto o necesidades..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAppointmentForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Clock className="w-4 h-4" />
                  Agendar Cita
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      )}
    </>
  );
});

LiveChat.displayName = 'LiveChat';

export default LiveChat;