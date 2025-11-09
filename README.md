# 🚀 DigitalFlow - Agencia de Desarrollo Web

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://digitalflow-agency.netlify.app)
[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.8-green.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.18-blue.svg)](https://tailwindcss.com/)

## 🌟 **¿Qué es DigitalFlow?**

DigitalFlow es una **agencia de desarrollo web moderna** que combina diseño elegante con tecnología avanzada. Este repositorio contiene el sitio web oficial con funcionalidades innovadoras como:

- 🤖 **Chat AI inteligente** con OpenAI
- 📧 **Sistema de emails automático** con EmailJS  
- 📱 **Diseño 100% responsive**
- 🎨 **Animaciones fluidas** con Framer Motion
- ⚡ **Rendimiento optimizado** con Vite

## 🎯 **Demo en Vivo**

👉 **[Ver sitio web live](https://digitalflow-agency.netlify.app)**

## � **Características Principales**

### 🤖 **Asistente Virtual Inteligente**
- Chat AI powered by **OpenAI GPT-3.5-turbo**
- Detección automática de solicitudes de citas
- Integración directa con WhatsApp (+34 692 51 80 29)
- Sistema de reservas con formulario dinámico

### 📧 **Sistema de Notificaciones Dual**
- **EmailJS** configurado para confirmaciones automáticas
- Emails a clientes con detalles de la cita
- Notificaciones al administrador para seguimiento
- Templates personalizados para cada tipo de comunicación

### 🎨 **Diseño y Experiencia**
- **Responsive design** optimizado para móviles
- Animaciones suaves con **Framer Motion**
- Componentes reutilizables y modulares
- Diseño centrado en la conversión

### ⚡ **Rendimiento y SEO**
- Build optimizado con **Vite**
- CSS minificado con **Tailwind**
- Imágenes optimizadas y lazy loading
- Meta tags configurados para SEO

## 🛠️ **Stack Tecnológico**

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | 19.2.0 | Framework principal |
| **Vite** | 5.4.8 | Build tool y dev server |
| **Tailwind CSS** | 3.4.18 | Styling y responsive design |
| **Framer Motion** | 11.11.1 | Animaciones |
| **OpenAI API** | 4.67.1 | Chat inteligente |
| **EmailJS** | 4.4.1 | Sistema de emails |
| **Lucide React** | 0.445.0 | Iconos |

## � **Instalación y Configuración**

### **Prerrequisitos**
- Node.js 18+ 
- npm 8+
- Cuenta en OpenAI
- Cuenta en EmailJS

### **1. Clonar el repositorio**
```bash
git clone https://github.com/SebastianStack/DigitalFlow.git
cd DigitalFlow
```

### **2. Instalar dependencias**
```bash
npm install
```

### **3. Configurar variables de entorno**
Crea un archivo `.env` en la raíz del proyecto:

```env
# OpenAI Configuration
VITE_OPENAI_API_KEY=tu_openai_api_key

# EmailJS Configuration  
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
VITE_EMAILJS_CLIENT_TEMPLATE_ID=tu_template_cliente
VITE_EMAILJS_ADMIN_TEMPLATE_ID=tu_template_admin

# Contact Configuration
VITE_CONTACT_EMAIL=digitalflow.esp@gmail.com
VITE_ADMIN_EMAIL=digitalflow.esp@gmail.com
```

### **4. Ejecutar en desarrollo**
```bash
npm run dev
```

### **5. Build para producción**
```bash
npm run build
```

## 📁 **Estructura del Proyecto**

```
DigitalFlow/
├── 📂 components/           # Componentes React
│   ├── 🤖 LiveChat.jsx     # Chat AI y sistema de reservas
│   ├── 📧 Contact.jsx      # Formulario de contacto
│   ├── 🏠 Hero.jsx         # Sección principal
│   ├── 🛠️ Services.jsx     # Servicios (sin precios públicos)
│   ├── 📊 Stats3D.jsx      # Estadísticas animadas
│   └── 🎨 [otros...]       # Más componentes
│
├── 📂 src/                  # Código fuente principal
│   ├── 🎯 App.jsx          # Componente principal
│   ├── 🎨 index.css        # Estilos globales
│   └── ⚡ main.jsx         # Punto de entrada
│
├── 📂 public/               # Archivos estáticos
│   ├── 🖼️ favicon.svg      # Favicon personalizado
│   └── 📄 [otros...]       # Más assets
│
├── � package.json          # Dependencias y scripts
├── ⚙️ vite.config.js       # Configuración de Vite
├── 🎨 tailwind.config.js   # Configuración de Tailwind
└── 📚 [docs...]            # Documentación adicional
```

## 🔧 **Componentes Principales**

### **LiveChat.jsx** 🤖
El corazón del sistema de interacción:
- Chat AI con OpenAI integrado
- Detección inteligente de reservas
- Formulario de citas dinámico
- Integración con WhatsApp
- Sistema dual de emails

### **Contact.jsx** 📧  
Formulario de contacto profesional:
- Validación en tiempo real
- Envío dual de confirmaciones
- Diseño responsive optimizado
- Integración con EmailJS

### **Services.jsx** 🛠️
Showcase de servicios:
- Cards interactivas con flip effect
- Información detallada sin precios
- Enfoque en beneficios y conversión
- Animaciones suaves

## 📧 **Configuración EmailJS**

El proyecto incluye un sistema completo de notificaciones:

### **Templates configurados:**
- `template_t0azjs1` - Confirmaciones a clientes
- `template_345r26o` - Notificaciones al admin

### **Variables utilizadas:**
- `{{to_name}}` - Nombre del cliente
- `{{appointment_date}}` - Fecha de la cita  
- `{{appointment_time}}` - Hora de la cita
- `{{service_type}}` - Tipo de servicio
- `{{client_message}}` - Mensaje del cliente

## 🤖 **Configuración OpenAI**

### **Modelo utilizado:** GPT-3.5-turbo

### **Prompt del sistema:**
El asistente está configurado como experto en servicios digitales con:
- Conocimiento especializado en desarrollo web
- Detección de intenciones de reserva
- Respuestas personalizadas y profesionales
- Redirección inteligente a formularios

## 🚀 **Deploy y Hosting**

### **Netlify (Recomendado)**
1. Conecta tu repositorio GitHub
2. Configura las variables de entorno
3. Deploy automático en cada push

### **Variables de entorno en Netlify:**
```
VITE_OPENAI_API_KEY=tu_key
VITE_EMAILJS_SERVICE_ID=tu_service
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
VITE_EMAILJS_CLIENT_TEMPLATE_ID=tu_template_client
VITE_EMAILJS_ADMIN_TEMPLATE_ID=tu_template_admin
```

## 🎯 **Funcionalidades Destacadas**

### ✅ **Sistema de Reservas Completo**
- Chat AI detecta intención de reserva
- Formulario dinámico con validación
- Confirmación dual por email
- Integración con WhatsApp

### ✅ **Experiencia de Usuario Optimizada**
- Responsive design mobile-first
- Animaciones fluidas y profesionales
- Carga rápida y optimizada
- Navegación intuitiva

### ✅ **Conversión Enfocada**
- Servicios sin precios para generar consultas
- Call-to-actions estratégicamente ubicados
- Formularios optimizados para conversión
- Chat proactivo para engagement

## 🤝 **Contribuir**

¿Quieres contribuir al proyecto?

1. **Fork** el repositorio
2. Crea una **branch** para tu feature
3. **Commit** tus cambios
4. **Push** a tu branch
5. Abre un **Pull Request**

## 📱 **Contacto**

- **Web**: [digitalflow-agency.netlify.app](https://digitalflow-agency.netlify.app)
- **WhatsApp**: +34 692 51 80 29
- **Email**: digitalflow.esp@gmail.com
- **GitHub**: [@SebastianStack](https://github.com/SebastianStack)

## 📄 **Licencia**

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

### 💡 **¿Necesitas ayuda?**

Si tienes dudas sobre la configuración o quieres implementar algo similar:

1. 📖 Revisa la [documentación adicional](./EMAILJS_SETUP.md)
2. 🤖 Usa el chat AI del sitio web
3. 📧 Contacta a través del formulario
4. 💬 Escribe por WhatsApp

**⭐ Si te gusta el proyecto, ¡dale una estrella!**