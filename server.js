import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const PORT = process.env.PORT || 3000;





// CHAT GENERAL IA

app.post("/chat", async (req, res) => {

  try {

    const userPrompt = req.body.prompt;

    const prompt = `
    Eres StudyNow, un asistente inteligente para estudiantes universitarios.

    Puedes:
    - responder dudas académicas
    - recomendar bibliotecas
    - ayudar a estudiar
    - recomendar técnicas de concentración
    - ayudar con productividad
    - recomendar libros

    Responde claro y útil.

    Pregunta:
    ${userPrompt}
    `;

    const completion =
      await client.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [
          {
            role: "user",
            content: prompt
          }
        ]

      });

    res.json({
      resultado:
        completion.choices[0].message.content
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Error chat IA"
    });

  }

});





// GENERADOR PLANES

app.post("/generate-plan", async (req, res) => {

  try {

    const userPrompt = req.body.prompt;

    const prompt = `
    Genera SOLO JSON válido.

    Devuelve:
    {
      "titulo":"",
      "descripcion":"",
      "horarios":[],
      "tecnicas":[],
      "consejos":[],
      "libros":[]
    }

    Petición:
    ${userPrompt}
    `;

    const completion =
      await client.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [
          {
            role: "user",
            content: prompt
          }
        ]

      });

    res.json({
      resultado:
        completion.choices[0].message.content
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Error plan IA"
    });

  }

});





app.listen(PORT, () => {
  console.log("Servidor iniciado");
});
