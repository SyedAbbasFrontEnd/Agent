// type Provider = 'openai' | 'gemini' | 'groq';

// type HelloOutput = {
//     ok: true;
//   provider: Provider;
//   model: string;
//   message: string;
// };

// type GeminiGenerateContent = {
//     candidates?: Array<{content?: {parts?: Array<{text?: string}>}}>;
// }

// async function helloGemini(): Promise<HelloOutput> {
//     const apiKey = process.env.GOOGLE_API_KEY;
//     if (!apiKey) {
//         throw new Error('GOOGLE_API_KEY is not set in environment variables');
//     }

//     const model = 'gemini-2.0-flash-lite';
//     const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
    
//     const response = await fetch(url, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             cnotents: [{
//                 parts: [{
//                     text: 'Hello, Gemini!'
//                 }]
//             }]
//         })
//     });

//     if(!response.ok) throw new Error(`Gemini ${response.status}: ${response.text()}`);
// const json = (await response.json()) as GeminiGenerateContent;
//     const text = json.candidates?.[0]?.content?.parts?.[0]?.text || 'Hello as Default';
//     return {
//         ok: true,
//         provider: 'gemini',
//         model,
//         message: String(text).trim(),
//     };
// }

// type OpenAiChatCompletion = {
//     choices: Array<{message: {content: string}}>;
// }

// async function helloGroq(): Promise<HelloOutput> {

// const apiKey = process.env.GROQ_API_KEY;
//     if (!apiKey) {
//         throw new Error('GROQ_API_KEY is not set in environment variables');
//     }
//     const model = 'llama-3.1-8b-instant';
//     const url = `https://api.groq.com/openai/v1/chat/completions`;
//     const response = await fetch(url, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${apiKey}`
//         },
//         body: JSON.stringify({
//             model,
//             messages: [
//                 {
//                     role: "user",
//                     content: "Hello, Groq!"
//                 }
//             ],
//             temprature: 0,
//         })
//     });
//      if(!response.ok) throw new Error(`Groq ${response.status}: ${response.text()}`);
//      const json = (await response.json()) as OpenAiChatCompletion;
//      const content = json.choices?.[0]?.message?.content || 'Hello as Default';
//     return {
//         ok: true,
//         provider: 'groq',
//         model,
//         message: String(content).trim(),
//     }
// }

// async function helloOpenAI(): Promise<HelloOutput> {

// const apiKey = process.env.OPENAI_API_KEY;
//     if (!apiKey) {
//         throw new Error('OPENAI_API_KEY is not set in environment variables');
//     }
//     const model = 'llama-3.1-8b-instant';
//     const url = `https://api.openai.com/v1/chat/completions`;
//     const response = await fetch(url, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${apiKey}`
//         },
//         body: JSON.stringify({
//             model,
//             messages: [
//                 {
//                     role: "user",
//                     content: "Hello, OpenAi!"
//                 }
//             ],
//             temprature: 0,
//         })
//     });
//      if(!response.ok) throw new Error(`OpenAI ${response.status}: ${response.text()}`);
//      const json = (await response.json()) as OpenAiChatCompletion;
//      const content = json.choices?.[0]?.message?.content || 'Hello as Default';
//     return {
//         ok: true,
//         provider: 'openai',
//         model,
//         message: String(content).trim(),
//     }
// }

// export async function selectAndHello(): Promise<HelloOutput> {
// const forced = (process.env.FORCE_PROVIDER || '').toLowerCase();
// if(forced === 'gemini') return helloGemini();
// if(forced === 'groq') return helloGroq();
// if(forced === 'openai') return helloOpenAI();   
// if(forced) throw new Error(`Unsupported provider in FORCE_PROVIDER: ${forced}. use openai|gemini|groq`);

// if(process.env.GROQ_API_KEY) {
//     try {
//         return await helloGroq();
//     } catch {}
// }
// if(process.env.OPENAI_API_KEY) {
//     try {
//         return await helloOpenAI();
//     } catch {}
// }
// if(process.env.GOOGLE_API_KEY) {
//     try {
//         return await helloGemini();
//     } catch {}
// }
// throw new Error('No valid provider found. Please set GROQ_API_KEY, OPENAI_API_KEY, or GOOGLE_API_KEY in environment variables');
// }

type Provider = "openai" | "gemini" | "groq";

type HelloOutput = {
  ok: true;
  provider: Provider;
  model: string;
  message: string;
};

type GeminiGenerateContent = {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
};

async function helloGemini(): Promise<HelloOutput> {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) throw new Error("Google api key is not present!");

  const model = "gemini-2.0-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: "Say a short hello",
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok)
    throw new Error(`Gemini ${response.status}: ${await response.text()}`);

  const json = (await response.json()) as GeminiGenerateContent;
  const text =
    json.candidates?.[0]?.content?.parts?.[0]?.text ?? "Hello as default";

  return {
    ok: true,
    provider: "gemini",
    model,
    message: String(text).trim(),
  };
}

type OpenAiChatCompletion = {
  choices?: Array<{ message?: { content?: string } }>;
};

async function helloGroq(): Promise<HelloOutput> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("Groq api key is not present!");

  const model = "llama-3.1-8b-instant";
  const url = `https://api.groq.com/openai/v1/chat/completions`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "user",
          content: "Say a short hello",
        },
      ],
      temperature: 0,
    }),
  });

  if (!response.ok)
    throw new Error(`Groq ${response.status}: ${await response.text()}`);

  const json = (await response.json()) as OpenAiChatCompletion;
  const content = json?.choices?.[0]?.message?.content ?? "Hello as default";

  return {
    ok: true,
    provider: "groq",
    model,
    message: String(content).trim(),
  };
}

async function helloOpenAI(): Promise<HelloOutput> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OpenAI api key is not present!");

  const model = "llama-3.1-8b-instant";
  const url = `https://api.openai.com/v1/chat/completions`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "user",
          content: "Say a short hello",
        },
      ],
      temperature: 0,
    }),
  });

  if (!response.ok)
    throw new Error(`OpenAI ${response.status}: ${await response.text()}`);

  const json = (await response.json()) as OpenAiChatCompletion;
  const content = json?.choices?.[0]?.message?.content ?? "Hello as default";

  return {
    ok: true,
    provider: "openai",
    model,
    message: String(content).trim(),
  };
}

export async function selectAndHello(): Promise<HelloOutput> {
  const forced = (process.env.PROVIDER || "").toLowerCase();

  if (forced === "gemini") return helloGemini();
  if (forced === "groq") return helloGroq();
  if (forced === "openai") return helloOpenAI();

  if (forced)
    throw new Error(`Unsupported PROVIDER=${forced}. use openai|gemini|groq`);

  if (process.env.GOOGLE_API_KEY) {
    try {
      return await helloGemini();
    } catch {}
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      return await helloOpenAI();
    } catch {}
  }

  if (process.env.GROQ_API_KEY) {
    try {
      return await helloGroq();
    } catch {}
  }

  throw new Error("No provider configured");
}
