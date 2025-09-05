const http = require('http');
const handleRequest = require('./routes/router');

const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log(`Request received for: ${req.url}`);
  handleRequest(req, res);
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
