import  http from 'http';

const port = 8180;

function handle_request(request, response){
    response.writeHead(200, { 'Content-Type': 'text/plain' });
    response.end("Hello World!, Reads to REST?\n");
    console.log("Request");
}

http.createServer(handle_request).listen(port, '127.0.0.1');
console.log(`Starting server HTTP node.js in http://127.0.0.1:${port}`);
