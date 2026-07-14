require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir archivos estáticos de la carpeta actual
app.use(express.static(path.join(__dirname)));

app.post('/api/chat', async (req, res) => {
    try {
        const { messages, currentRoutine } = req.body;
        
        let systemPrompt = "Eres un entrenador y tutor de IA integrado en una aplicación de 'Generador de Rutinas'. Los usuarios pueden generar rutinas de ejercicio o estudio. Tu trabajo es ayudar al usuario con cualquier pregunta, crear rutinas personalizadas, o modificar su rutina actual. Responde en español de forma útil, motivadora y concisa.";
        
        systemPrompt += `\n\nIMPORTANTE: Si vas a proporcionar una nueva rutina o una rutina modificada, DEBES devolverla en formato JSON válido dentro de un bloque de código markdown exactamente de la siguiente manera:
\`\`\`json
{
  "title": "Nombre de la Rutina",
  "type": "ejercicio",
  "timeAvailable": 90,
  "tasks": [
    { "name": "Nombre de la tarea", "duration": 10, "description": "Descripción de la tarea" }
  ]
}
\`\`\`
El campo "type" debe ser estrictamente "ejercicio" o "estudio". Si el usuario solo hace una pregunta general y no pide una rutina, responde normalmente en texto sin usar bloques JSON.`;

        if (currentRoutine) {
            systemPrompt += `\n\nEl usuario tiene actualmente generada la siguiente rutina (${currentRoutine.title}, ${currentRoutine.timeAvailable} min):\n`;
            currentRoutine.tasks.forEach(t => {
                systemPrompt += `- ${t.name} (${t.duration} min): ${t.description}\n`;
            });
            systemPrompt += "Puedes referirte a esta rutina si el usuario te pide que la modifiques o mejores.";
        }

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "openrouter/free",
                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    ...messages
                ]
            })
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Error al comunicarse con OpenRouter:", error);
        res.status(500).json({ error: 'Hubo un error al procesar tu solicitud.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
