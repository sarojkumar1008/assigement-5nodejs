const fs = require('fs');
const path = require('path');

function servePage(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Server Error');
    } else {
      res.writeHead(statusCode, { 'Content-Type': 'text/html' });
      res.end(content);
    }
  });
}

function handleRequest(req, res) {
  const url = req.url;

  if (url === '/' || url === '/home') {
    servePage(res, path.join(__dirname, '../pages/home.html'));
  } else if (url === '/about') {
    servePage(res, path.join(__dirname, '../pages/about.html'));
  } else if (url === '/contact') {
    servePage(res, path.join(__dirname, '../pages/contact.html'));
  } else if (url === '/styles.css') {
    fs.readFile(path.join(__dirname, '../public/styles.css'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Server Error');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(data);
      }
    });
  } else {
    servePage(res, path.join(__dirname, '../pages/404.html'), 404);
  }
}

module.exports = handleRequest;
