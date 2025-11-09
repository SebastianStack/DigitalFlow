# 🚀 Configuración de EmailJS - Sistema Completo de Reservas

## 📧 Sistema de Doble Notificación (Cliente + Administrador)

### ✅ **PASO 1: Crear cuenta en EmailJS**
1. Ve a: https://dashboard.emailjs.com/admin
2. Crea una cuenta con tu email: `sebasleal.esp@gmail.com`
3. Confirma tu email

### ✅ **PASO 2: Configurar Servicio de Email**
1. En el dashboard, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona **"Gmail"** 
4. Conecta tu cuenta `sebasleal.esp@gmail.com`
5. **COPIA el Service ID** que aparece (ejemplo: `service_abc123`)

### ✅ **PASO 3: Crear PRIMER Template (Para CLIENTE - Reservas)**
1. Ve a **"Email Templates"**
2. Haz clic en **"Create New Template"**
3. Usa este contenido para el template del CLIENTE (Reservas):

**Template Name:** `Confirmación de Cita - Cliente`
**Subject:** `✅ Cita confirmada con DigitalFlow - {{appointment_date}}`

**Content:**
```
Hola {{to_name}},

¡Tu cita ha sido confirmada exitosamente! 🎉

📅 DETALLES DE TU CITA:
• Fecha: {{appointment_date}}
• Hora: {{appointment_time}}
• Servicio: {{service_type}}
• Duración: 30 minutos (consulta gratuita)

📞 INFORMACIÓN DE CONTACTO:
• Teléfono registrado: {{client_phone}}

💼 SOBRE TU PROYECTO:
{{client_message}}

---

📱 ¿NECESITAS CAMBIAR ALGO?
Si necesitas reprogramar o tienes alguna pregunta, puedes:
• WhatsApp: +34 600 000 000
• Email: sebasleal.esp@gmail.com
• Llamada directa: +34 600 000 000

🚀 PRÓXIMOS PASOS:
Sebastián se pondrá en contacto contigo 15 minutos antes de la cita para enviarte el enlace de la videollamada.

¡Estamos emocionados de conocer tu proyecto!

---
Equipo DigitalFlow
Transformamos ideas en soluciones digitales
```

4. **COPIA el Template ID del CLIENTE** (ejemplo: `template_client_123`)

### ✅ **PASO 4: Crear SEGUNDO Template (Para CLIENTE - Contacto General)**
1. Haz clic en **"Create New Template"** nuevamente
2. Usa este contenido para confirmación de contacto general:

**Template Name:** `Confirmación de Contacto - Cliente`
**Subject:** `✅ Hemos recibido tu mensaje - DigitalFlow`

**Content:**
```
Hola {{to_name}},

¡Gracias por contactarnos! 🚀

Hemos recibido tu solicitud sobre: {{service_type}}

📋 RESUMEN DE TU CONSULTA:
{{client_message}}

⏰ TIEMPO DE RESPUESTA:
Sebastián revisará tu consulta y te responderá en un máximo de 24 horas con una propuesta personalizada para tu proyecto.

📞 CONTACTO DIRECTO:
Si tienes alguna urgencia, puedes contactarnos:
• WhatsApp: +34 600 000 000
• Email: sebasleal.esp@gmail.com
• Llamada directa: +34 600 000 000

💡 MIENTRAS TANTO:
Te invitamos a revisar nuestro portafolio en la web y seguirnos en redes sociales para ver más proyectos exitosos.

¡Estamos emocionados de trabajar contigo!

---
Equipo DigitalFlow
Transformamos ideas en soluciones digitales
```

5. **COPIA el Template ID de CONTACTO CLIENTE** (ejemplo: `template_contact_client_456`)

### ✅ **PASO 5: Crear TERCER Template (Para ADMINISTRADOR - Reservas)**
1. Haz clic en **"Create New Template"** nuevamente
2. Usa este contenido para notificaciones de reservas:

**Template Name:** `Nueva Cita Agendada - Admin`
**Subject:** `🔔 Nueva cita: {{client_name}} - {{service_type}} ({{appointment_date}})`

**Content:**
```
🚨 NUEVA CITA AGENDADA

📋 DATOS DEL CLIENTE:
• Nombre: {{client_name}}
• Email: {{client_email}}
• Teléfono: {{client_phone}}

📅 DETALLES DE LA CITA:
• Fecha: {{appointment_date}}
• Hora: {{appointment_time}}
• Servicio solicitado: {{service_type}}

💬 MENSAJE DEL CLIENTE:
{{client_message}}

---

⚡ ACCIONES RECOMENDADAS:
1. Confirmar disponibilidad en tu calendario
2. Enviar enlace de videollamada 15 min antes
3. Preparar propuesta personalizada
4. Contactar cliente si hay dudas

📞 CONTACTO DIRECTO:
Para responder directamente al cliente: {{reply_to}}

---
Sistema automático de reservas DigitalFlow
```

6. **COPIA el Template ID del ADMINISTRADOR RESERVAS** (ejemplo: `template_admin_reservas_789`)

### ✅ **PASO 6: Crear CUARTO Template (Para ADMINISTRADOR - Contacto General)**
1. Haz clic en **"Create New Template"** una vez más
2. Usa este contenido para notificaciones de contacto general:

**Template Name:** `Nuevo Contacto - Admin`
**Subject:** `📨 Nuevo contacto: {{client_name}} - {{service_type}}`

**Content:**
```
📧 NUEVO MENSAJE DE CONTACTO

👤 DATOS DEL CLIENTE:
• Nombre: {{client_name}}
• Email: {{client_email}}
• Servicio de interés: {{service_type}}

💬 MENSAJE:
{{client_message}}

---

⚡ ACCIONES RECOMENDADAS:
1. Responder en máximo 24 horas
2. Revisar portafolio relevante al servicio
3. Preparar propuesta personalizada
4. Agendar llamada si es necesario

📞 RESPUESTA DIRECTA:
Puedes responder directamente a: {{reply_to}}

---
Sistema automático de contacto DigitalFlow
```

7. **COPIA el Template ID del ADMINISTRADOR CONTACTO** (ejemplo: `template_admin_contacto_012`)

### ✅ **PASO 7: Obtener Public Key**
1. Ve a **"Account"** → **"General"**
2. Busca **"Public Key"** 
3. **COPIA tu Public Key** (ejemplo: `AbC123dEf_GhI456JkL`)

### ✅ **PASO 8: Actualizar archivo .env**
Crea o actualiza el archivo `.env` en la raíz del proyecto:

```env
# Configuración EmailJS - Sistema Completo
VITE_EMAILJS_SERVICE_ID=tu_service_id_aqui
VITE_EMAILJS_CLIENT_TEMPLATE_ID=tu_template_cliente_reserva_id_aqui
VITE_EMAILJS_CLIENT_CONTACT_TEMPLATE_ID=tu_template_cliente_contacto_id_aqui
VITE_EMAILJS_ADMIN_TEMPLATE_ID=tu_template_admin_reserva_id_aqui
VITE_EMAILJS_ADMIN_CONTACT_TEMPLATE_ID=tu_template_admin_contacto_id_aqui
VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui

# Configuración de contacto
VITE_CONTACT_EMAIL=sebasleal.esp@gmail.com
VITE_ADMIN_EMAIL=sebasleal.esp@gmail.com
```

### ✅ **PASO 9: Reiniciar servidor**
```bash
npm run dev
```

---

## 🔧 **Funcionamiento del Sistema:**

### 📧 **Flujo de Emails:**
1. **Cliente reserva cita** → Se envían 2 emails automáticamente
2. **Email al cliente** → Confirmación con detalles de la cita
3. **Email a ti** → Notificación de nueva cita con datos del cliente

### ⚡ **Beneficios:**
- ✅ **Confirmación automática** para el cliente
- ✅ **Notificación inmediata** para ti
- ✅ **Datos completos** del cliente y su proyecto
- ✅ **Fallback inteligente** si fallan los emails
- ✅ **Logging completo** para debugging

### 🚀 **Estado actual:**
- ✅ Sistema de doble email implementado
- ✅ Formulario funcional con validaciones
- ✅ Manejo de errores inteligente
- ✅ Templates personalizados incluidos
- ⏳ EmailJS pendiente de configuración

---

## 💡 **Nota importante:**
Una vez configurado EmailJS, tanto tú como tus clientes recibirán emails automáticos cada vez que alguien agende una cita. ¡El sistema está listo para funcionar profesionalmente!

## 🔍 **Para debugging:**
Revisa la consola del navegador para ver los logs detallados del envío de emails.