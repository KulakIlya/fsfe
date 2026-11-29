const http = require('http');

http.createServer((req, res) => {
	res.write("123");
	res.end();
}).listen(3000);


