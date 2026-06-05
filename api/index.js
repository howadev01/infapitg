export const config = {
  runtime: 'edge',
};

export default async function handler(request) {
  const url = new URL(request.url);
  const telegramUrl = `https://api.telegram.org${url.pathname}${url.search}`;

  const headers = new Headers(request.headers);
  headers.set('host', 'api.telegram.org');

  const fetchOptions = {
    method: request.method,
    headers: headers
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const bodyBuffer = await request.arrayBuffer();
    if (bodyBuffer.byteLength > 0) {
      fetchOptions.body = bodyBuffer;
    }
  }

  try {
    const response = await fetch(telegramUrl, fetchOptions);
    return response;
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Vercel Proxy Error', message: error.message }), {
      status: 502,
      headers: { 'content-type': 'application/json' }
    });
  }
}
