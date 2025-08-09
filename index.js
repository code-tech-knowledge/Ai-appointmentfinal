// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const { OpenAI } = require('openai');

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// app.post('/api/appointment', async (req, res) => {
//   const { message } = req.body;

//   if (!message) {
//     return res.status(400).json({ reply: 'No message received' });
//   }

//   try {
//     const chatCompletion = await openai.chat.completions.create({
//       model: 'gpt-3.5-turbo',
//       messages: [
//         {
//           role: 'system',
//           content: `You are an AI appointment assistant. Your job is to extract doctor type, date, and time from user messages and confirm appointments.`,
//         },
//         {
//           role: 'user',
//           content: message,
//         },
//       ],
//     });

//     const aiReply = chatCompletion.choices[0].message.content;
//     res.json({ reply: aiReply });
//   } catch (error) {
//     console.error('OpenAI Error:', error);
//     res.status(500).json({ reply: 'Something went wrong with AI processing.' });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.OPENAI_API_KEY;
const API_URL = process.env.API_URL;

app.post('/api/appointment', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: 'No message received' });
  }

  try {
    const response = await axios.post(
      `${API_URL}?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
You are a helpful and friendly AI assistant for booking doctor appointments.

Always respond in a polite, human-like tone. Understand the user's message and:
- If they say "hi", greet them and ask if they need help booking an appointment.
- If they ask about booking, confirm the doctor type, date, and time.
- If any information is missing, gently ask for it.

Example:
- User: "hi" → Assistant: "Hi there! How can I help you today? Are you looking to book a doctor’s appointment?"
- User: "I need a skin doctor" → Assistant: "Got it! When would you like to schedule your appointment with a dermatologist?"

Now respond to this message: "${message}"
`
              }
            ]
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const aiReply =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Sorry, I could not generate a response.';
      
    res.json({ reply: aiReply });
  } catch (error) {
    console.error('Gemini API Error:', error.response?.data || error.message);
    res.status(500).json({ reply: 'Something went wrong with Gemini AI processing.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
