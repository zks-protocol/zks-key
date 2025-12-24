/**
 * ZKS-Key Worker - Cryptographic Entropy Endpoint
 * 
 * Provides cryptographically secure random bytes using Cloudflare's Web Crypto API.
 * Used for the Wasif Vernam quantum-resistant encryption layer in ZKS-VPN.
 * 
 * Endpoints:
 *   GET /entropy?size=32 - Returns JSON with hex-encoded entropy
 *   GET /health - Health check
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS headers for cross-origin requests
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Health check
    if (path === '/' || path === '/health') {
      return new Response(JSON.stringify({
        status: 'ok',
        service: 'zks-key',
        version: '1.0.0',
        description: 'Cryptographic entropy endpoint for ZKS-VPN'
      }), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    // Entropy endpoint
    if (path === '/entropy') {
      // Parse size parameter (default 32 bytes)
      const size = Math.min(parseInt(url.searchParams.get('size') || '32'), 1024);
      
      // Generate cryptographically secure random bytes
      const entropy = new Uint8Array(size);
      crypto.getRandomValues(entropy);
      
      // Convert to hex string
      const entropyHex = Array.from(entropy)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
      
      return new Response(JSON.stringify({
        entropy: entropyHex,
        size: size,
        timestamp: new Date().toISOString()
      }), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    // 404 for unknown paths
    return new Response(JSON.stringify({
      error: 'Not Found',
      endpoints: ['/entropy', '/health']
    }), {
      status: 404,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });
  }
};
