// console.log("Hello, World!");

// const uuid = require('uuid');
// console.log(uuid.v4());

// const http = require('http');

// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/html');
//   res.end("<h1>Hello, World!</h1>");
// });

// server.listen(3000, '127.0.0.1', () => {
//   console.log('Server running...');
// });

const express = require('express');
const app = express();
const PORT = 3000;  

app.get('/', (req, res) => {
  res.send('<h1>Hello, World!</h1>');
});
app.post('/', (req, res) => {
  res.send('<h1>Hello, World! (POST)</h1>');
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});