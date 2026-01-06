document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const launcher = document.getElementById('chatLauncher');
    const container = document.getElementById('chatContainer');
    const closeBtn = document.getElementById('closeBtn');
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatBody = document.getElementById('chatBody');
    const typingIndicator = document.getElementById('typingIndicator');

    let isOpen = false;

    // --- MANEJO DE ESTADO UI ---
    function toggleChat() {
        isOpen = !isOpen;
        if (isOpen) {
            container.classList.add('active');
            userInput.focus();
        } else {
            container.classList.remove('active');
        }
    }

    launcher.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // --- LÓGICA DE ENVÍO ---
    function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        // 1. Renderizar mensaje de usuario
        appendMessage(text, 'user-msg');
        userInput.value = '';

        // 2. Mostrar "Escribiendo..."
        showTyping();

        // 3. Simular delay de red (UX)
        setTimeout(() => {
            const response = getBotResponse(text);
            hideTyping();
            appendMessage(response.html, 'bot-msg');
        }, 1200);
    }

    // Event listeners para enviar
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // --- GENERADOR DE HTML DE MENSAJES ---
    function appendMessage(htmlContent, className) {
        const div = document.createElement('div');
        div.classList.add('message', className);
        div.innerHTML = htmlContent;
        
        // Insertar antes del indicador de escritura
        chatBody.insertBefore(div, typingIndicator);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTyping() {
        typingIndicator.classList.remove('hidden');
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function hideTyping() {
        typingIndicator.classList.add('hidden');
    }

    // --- CEREBRO DEL BOT (BASE DE CONOCIMIENTO SIMULADA) ---
    // Aquí es donde defines las respuestas basadas en los manuales de Interbank
    function getBotResponse(input) {
        const text = input.toLowerCase();

        // CASO 1: MATERIALES / MUEBLE BIENVENIDA (Imagen 1)
        if (text.includes('material') || text.includes('mueble') || text.includes('entrada') || text.includes('madera')) {
            return {
                html: `
                    Según la <b>Lámina D7 (Pág. 87)</b> del Mobiliario Universal Full, el "Mueble de Bienvenida" se compone de:
                    <br><br>
                    <ul>
                        <li><b>Estructura:</b> Metálica (Item 1).</li>
                        <li><b>Revestimiento:</b> Formica Roble Flor Morado (Item 2).</li>
                        <li><b>Letras:</b> MDF de 9mm pintado blanco.</li>
                        <li><b>Iluminación:</b> Cinta LED en base inferior.</li>
                    </ul>
                    <div class="ref-card">
                        <div class="ref-header">Detalle Constructivo</div>
                        <div class="ref-image-placeholder" style="background-image: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://dummyimage.com/400x200/e3e3e3/333&text=Detalle+Mueble+Pág+87');">
                            [Ver Plano Pág. 87]
                        </div>
                        <div class="ref-content">
                            <div class="ref-title">Mueble Bienvenida sobre tabique Barista</div>
                            <div class="ref-desc">Ubicación: Tiendas doble altura.</div>
                            <a href="#" class="ref-link">📄 Ver especificación completa</a>
                        </div>
                    </div>
                `
            };
        }

        // CASO 2: LOGO / ISOTIPO / BRANDING (Imagen 3)
        if (text.includes('logo') || text.includes('isotipo') || text.includes('medida') || text.includes('altura') || text.includes('dimension')) {
            return {
                html: `
                    Para la aplicación del <b>Isotipo Interbank</b> detrás del barista, existen 3 criterios según la altura del local (Pág. 20):
                    <br><br>
                    1. <b>Cielo raso < 3.20m:</b> Isotipo de 0.50m x 0.50m.
                    <br>2. <b>Doble altura:</b> Isotipo de 0.50m (con jardinera) o 0.75m (sin jardinera).
                    <br><br>
                    Se debe centrar respecto al letrero <i>"Tu experiencia comienza aquí"</i>.
                    <div class="ref-card">
                        <div class="ref-header">Manual de Branding</div>
                        <div class="ref-image-placeholder" style="background-image: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://dummyimage.com/400x200/052a78/fff&text=Grid+Isotipo+Pág+20');">
                            [Esquema de Alturas]
                        </div>
                        <div class="ref-content">
                            <div class="ref-title">Criterios de dimensiones Isotipo IBK</div>
                            <a href="#" class="ref-link">📄 Ver diagramación Pág. 20</a>
                        </div>
                    </div>
                `
            };
        }

        // CASO 3: SALUDOS
        if (text.includes('hola') || text.includes('buenos')) {
            return {
                html: "¡Hola! 👋 Estoy conectado a la base de datos de <b>Normativa de Agencias</b>. Pregúntame sobre acabados, letreros o mobiliario."
            };
        }

        // DEFAULT
        return {
            html: `
                Entiendo tu consulta, pero en esta demo estoy entrenado específicamente para:
                <br>• Mobiliario de Bienvenida.
                <br>• Normas de Isotipo y Branding.
                <br><br>
                Intenta con: <i>"¿Qué fórmica se usa en el mueble?"</i>
            `
        };
    }
});