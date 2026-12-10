// Every request goes to the "modelo" worker through a service binding (workers.dev -> workers.dev fetch is blocked).
export default { fetch: (request, env) => env.APP.fetch(request) };
