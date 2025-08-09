import React, { useState } from 'react';
import axios from 'axios';

function ChatBox() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/appointment', {
        message: prompt,
      });
      setResponse(res.data.reply);
    } catch (err) {
      console.error(err);
      setResponse('Error contacting AI. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-box">
      <textarea
        placeholder="Describe your appointment request..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={handleSend} disabled={loading}>
        {loading ? 'Processing...' : 'Submit'}
      </button>
      {response && (
        <div className="response-box">
          <strong>AI Response:</strong>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default ChatBox;
