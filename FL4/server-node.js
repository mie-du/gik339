console.log('Hej från node.js');
const http = require('http');

console.log(http);

//function serverFunction(req, res) {}
const server = http.createServer((req, res) => {
  console.log(req.method);

  const data = {
    message: 'Hej från Node.js server'
  };

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
});

server.listen(3000, () =>
  console.log('server running on http://localhost:3000')
);
