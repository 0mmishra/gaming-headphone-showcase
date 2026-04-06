const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const PRIMARY_MODEL = 'openai/gpt-4o-mini';
const FALLBACK_MODEL = 'meta-llama/llama-3.3-70b-instruct:free';
const REFERER = 'http://localhost:5173';
const TITLE = 'Gaming Headphone Chatbot';
const SYSTEM_PROMPT = 'You are a customer support assistant for gaming headphones. Only answer headphone-related queries.';
const MAX_RETRIES = 2;

function resolveApiKey(env) {
  const apiKey = env.VITE_OPENROUTER_API_KEY || env.OPENROUTER_API_KEY || '';

  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === 'your_actual_key') {
    throw new Error('Missing OpenRouter API key. Set VITE_OPENROUTER_API_KEY in .env and restart the dev server.');
  }

  return apiKey;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function requestCompletion({ apiKey, messages, model }) {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': REFERER,
      'X-Title': TITLE,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error: ${response.status}${errorText ? ` - ${errorText}` : ''}`);
  }

  return response.json();
}

async function fetchWithRetry(apiKey, messages) {
  let lastError;
  const models = [PRIMARY_MODEL, FALLBACK_MODEL];

  for (const model of models) {
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
      try {
        console.log('Sending request...', { model, attempt: attempt + 1, messageCount: messages.length });
        const data = await requestCompletion({ apiKey, messages, model });
        console.log('Response:', data);
        return data;
      } catch (error) {
        console.error('OpenRouter request failed:', error);
        lastError = error;

        if (attempt < MAX_RETRIES) {
          await delay(700 * (attempt + 1));
        }
      }
    }
  }

  throw lastError;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', (chunk) => {
      raw += chunk;
    });

    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(new Error('Invalid JSON body.'));
      }
    });

    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function handleChatRequest(req, res, env) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const messages = Array.isArray(body.messages) ? body.messages : [];

    if (!messages.length) {
      sendJson(res, 400, { error: 'Messages are required.' });
      return;
    }

    const apiKey = resolveApiKey(env);
    const data = await fetchWithRetry(apiKey, messages);
    sendJson(res, 200, data);
  } catch (error) {
    console.error('Chat proxy error:', error);
    sendJson(res, 500, { error: error.message || 'Chat proxy failed.' });
  }
}

export function createOpenRouterProxy(env) {
  return function openRouterProxy(req, res, next) {
    if (req.url !== '/api/chat') {
      next();
      return;
    }

    handleChatRequest(req, res, env);
  };
}
