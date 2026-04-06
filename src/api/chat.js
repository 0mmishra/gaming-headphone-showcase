const MAX_RETRIES = 2;

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendMessage(messages) {
  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      console.log('Sending request...', { attempt: attempt + 1, messageCount: messages.length });

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages }),
      });

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      console.log('Response:', data);
      return data;
    } catch (error) {
      lastError = error;

      if (attempt < MAX_RETRIES) {
        await wait(700 * (attempt + 1));
        continue;
      }
    }
  }

  throw lastError;
}
