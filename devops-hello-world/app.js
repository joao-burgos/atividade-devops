const http = require('http');

const PORTA = process.env.PORT || 3000;

function tratarRequisicao(requisicao, resposta) {
  if (requisicao.url === '/health') {
    resposta.writeHead(200, { 'Content-Type': 'application/json' });
    return resposta.end(JSON.stringify({ status: 'ok' }));
  }
  resposta.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  resposta.end('Hello World!\n');
}

const servidor = http.createServer(tratarRequisicao);

if (require.main === module) {
  servidor.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
  });
}

module.exports = { servidor, tratarRequisicao };
