javascript
const http = require('http');
http.createServer((req, res) => {
    res.end('Hello from Node CI/CD Pipeline');
}).listen(3000);
