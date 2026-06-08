// Check FastAPI docs endpoint to confirm it's alive and see what's registered
const testDocs = async () => {
  try {
    // Test the FastAPI openapi schema
    const r1 = await fetch('http://127.0.0.1:8000/openapi.json');
    const schema = await r1.json();
    console.log('FastAPI paths:', Object.keys(schema.paths || {}));
  } catch (e) {
    console.log('Docs error:', e.message);
  }

  // Try the exact endpoint with verbose error
  try {
    const r2 = await fetch('http://127.0.0.1:8000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'say hi in one word' })
    });
    console.log('Status:', r2.status, r2.statusText);
    const headers = Object.fromEntries(r2.headers.entries());
    console.log('Content-Type:', headers['content-type']);
    const text = await r2.text();
    console.log('Body:', text.slice(0, 800));
  } catch (e) {
    console.log('Chat error:', e.message);
  }
};
testDocs();
