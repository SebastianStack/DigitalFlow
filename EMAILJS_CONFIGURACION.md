# 🚀 Configuración de EmailJS - Guía Paso a Paso

## 📧 El formulario de contacto necesita configuración de EmailJS

### ✅ **PASO 1: Crear cuenta en EmailJS**
1. Ve a: https://dashboard.emailjs.com/admin
2. Crea una cuenta con tu email: `sebasteal.esp@gmail.com`
3. Confirma tu email

### ✅ **PASO 2: Configurar Servicio de Email**
1. En el dashboard, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona **"Gmail"** 
4. Conecta tu cuenta `sebasteal.esp@gmail.com`
5. **COPIA el Service ID** que aparece (ejemplo: `service_abc123`)

### ✅ **PASO 3: Crear Template de Email**
1. Ve a **"Email Templates"**
2. Haz clic en **"Create New Template"**
3. Usa este contenido para el template:

**Subject:** `Nuevo mensaje de contacto - {{service_type}}`

**Content:**
```
Hola,

Has recibido un nuevo mensaje de contacto desde tu website:

Nombre: {{from_name}}
Email: {{from_email}}
Servicio solicitado: {{service_type}}

Mensaje:
{{message}}

---
Este mensaje fue enviado desde el formulario de contacto de tu website.
Para responder, puedes escribir directamente a: {{reply_to}}
```

4. **COPIA el Template ID** (ejemplo: `template_xyz789`)

### ✅ **PASO 4: Obtener Public Key**
1. Ve a **"Account"** → **"General"**
2. Busca **"Public Key"** 
3. **COPIA tu Public Key** (ejemplo: `AbC123dEf_GhI456JkL`)

### ✅ **PASO 5: Actualizar archivo .env**
Abre el archivo `.env` y completa:

```env
# Configuración EmailJS NUEVA
VITE_EMAILJS_SERVICE_ID=tu_service_id_aqui
VITE_EMAILJS_TEMPLATE_ID=tu_template_id_aqui  
VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui
VITE_CONTACT_EMAIL=sebasteal.esp@gmail.com
```

### ✅ **PASO 6: Reiniciar servidor**
```bash
npm run dev
```

---

## 🔧 **Estado actual:**
- ✅ Formulario funcional (modo demo)
- ⏳ EmailJS pendiente de configuración
- ✅ Estilos y validación completados

## 💡 **Nota importante:**
Mientras configuras EmailJS, el formulario mostrará un mensaje de confirmación temporal y registrará los datos en la consola del navegador para que puedas ver que todo funciona correctamente.