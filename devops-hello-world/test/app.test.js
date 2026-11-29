const test = require('node:test');
const assert = require('node:assert');
const { servidor } = require('../app');

test('GET / retorna Hello World', async () => {
  await new Promise((resolver) => servidor.listen(0, resolver));
  const { port: porta } = servidor.address();

  const resposta = await fetch(`http://localhost:${porta}/`);
  const corpo = await resposta.text();

  assert.strictEqual(resposta.status, 200);
  assert.strictEqual(corpo.trim(), 'Hello World!');

  await new Promise((resolver) => servidor.close(resolver));
});
