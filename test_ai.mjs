const testAI = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/ai/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'hello', role: 'attendee' })
    });
    console.log('HTTP status:', res.status);
    const data = await res.json();
    console.log('Response:', JSON.stringify(data).slice(0, 300));
  } catch (err) {
    console.log('FETCH ERROR:', err.message);
  }
};
testAI();
