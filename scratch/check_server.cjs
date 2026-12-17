const http = require('http');

http.get('http://localhost:5175', (res) => {
  console.log('Server status:', res.statusCode);
}).on('error', (err) => {
  console.error('Server error:', err.message);
});
