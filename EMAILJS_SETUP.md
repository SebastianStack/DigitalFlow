# 📧 Configuración de EmailJS para Formulario de Contacto

## 🚀 Pasos para configurar el envío de emails:

### 1. **Crear cuenta en EmailJS**
- Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
- Crea una cuenta gratuita (permite 200 emails/mes)

### 2. **Configurar tu servicio de email**
- En el dashboard, ve a **"Email Services"**
- Haz clic en **"Add New Service"**
- Selecciona tu proveedor (Gmail, Outlook, Yahoo, etc.)
- Sigue las instrucciones para conectar tu email
- **Guarda el SERVICE_ID** que aparece

### 3. **Crear un template de email**
- Ve a **"Email Templates"**
- Haz clic en **"Create New Template"**
- Usa este template básico:

```
Asunto: Nuevo contacto desde tu web - {{from_name}}

Hola,

Has recibido un nuevo mensaje de contacto:

Nombre: {{from_name}}
Email: {{from_email}}
Servicio: {{service_type}}

Mensaje:
{{message}}

---
Puedes responder directamente a: {{reply_to}}
```

- **Guarda el TEMPLATE_ID**

### 4. **Obtener tu Public Key**
- Ve a **"Account"** → **"General"**
- Copia tu **Public Key**

### 5. **Configurar variables de entorno**
- Crea un archivo `.env.local` en la raíz de tu proyecto
- Agrega estas variables con tus valores reales:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
VITE_CONTACT_EMAIL=tu-email@gmail.com
```

### 6. **Reiniciar el servidor**
```bash
npm run dev
```

## ✅ **Prueba el formulario**
- Ve a la sección de contacto
- Completa y envía el formulario
- Deberías recibir el email en tu bandeja de entrada

## 🔧 **Troubleshooting**

**Error "Service not found":**
- Verifica que el SERVICE_ID sea correcto
- Asegúrate de que el servicio esté activo en EmailJS

**Error "Template not found":**
- Verifica que el TEMPLATE_ID sea correcto
- Asegúrate de que el template esté publicado

**No llegan los emails:**
- Revisa la carpeta de spam
- Verifica que el email esté bien configurado en EmailJS
- Chequea los logs de la consola del navegador

## 💡 **Alternativas sin backend:**

### **Opción 2: Formspree** (Más simple)
```bash
npm install @formspree/react
```
- Solo necesitas crear una cuenta en formspree.io
- Obtienes un endpoint y listo

### **Opción 3: Netlify Forms** (Si usas Netlify)
- Solo agrega `netlify` al form y funciona automáticamente

### **Opción 4: GetForm**
- Servicio similar a Formspree
- Gratuito hasta 50 envíos/mes

¿Cuál prefieres implementar?