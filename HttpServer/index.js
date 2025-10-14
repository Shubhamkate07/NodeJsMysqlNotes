
// http_example.js
const http = require('http');

const server = http.createServer((req, res) => {
  // Set header
  res.setHeader('Content-Type', 'text/plain');

  // Routing logic
  if (req.url === '/' && req.method === 'GET') {
    res.statusCode=200;
    res.write('Hello from Home Page!');
  } else if (req.url === '/about' && req.method === 'GET') {
    res.write('This is the About page.');
  } else {
    res.statusCode = 404;
    res.write('404 Page Not Found');
  }

  res.end();
});

server.listen(3000, () => {
  console.log('Server is running at http://localhost:3000');
});

