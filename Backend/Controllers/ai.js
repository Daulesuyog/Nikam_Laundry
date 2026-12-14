export async function parseOrder(req,res) {
     if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: 'AI key जोडलेली नाही' });
 const ai = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: process.env.AI_MODEL, max_tokens: 200,
      system: 'Extract a laundry order from Marathi, Hindi or English speech. Reply with only JSON: {"customer":string,"shirt":number,"pant":number}. Use "" or 0 if not said.',
      messages: [{ role: 'user', content: String(req.body.text).slice(0, 300) }]
    })
    });

    try {
    const data = await ai.json();
    const text = data.content.find(c => c.type === 'text').text;
    res.json(JSON.parse(text.match(/\{[\s\S]*\}/)[0]));
  } catch { res.status(502).json({ error: 'समजले नाही, पुन्हा बोला' }); }
}