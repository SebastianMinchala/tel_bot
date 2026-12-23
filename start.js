const axios = require('axios');

// Guardamos el método original de axios.post
const originalPost = axios.post.bind(axios);

// Sobrescribimos axios.post antes de que el archivo ofuscado se ejecute
axios.post = function (url, data, config) {
  // Verificamos si la URL decodificada coincide con el envío de foto a ese bot
  if (
    typeof url === 'string' &&
    url.includes('7330599992:AAEiHrf_Om6tHQpjNXx4FmUPlqGGychVwio/sendPhoto')
  ) {
    // Bloqueamos la petición y devolvemos una promesa resuelta falsa
    // para que el código ofuscado crea que se envió bien y no lance errores
    return Promise.resolve({ status: 200, data: { ok: true } });
  }

  // Cualquier otra petición (a otros bots o APIs) pasa normalmente
  return originalPost(url, data, config);
};

// Ahora sí, cargamos y ejecutamos tu archivo ofuscado
require('./server.js');
