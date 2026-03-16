const http = require('http');
const fs = require('fs');
const zlib = require('zlib');

const options = {
    hostname: 'localhost',
    port: 3001,
    method: 'POST',
    headers: {
        'Content-Encoding': 'gzip'
    }
};

const req = http.request(options, (res) => {
    res.on('data', (chunk) => console.log(`Відповідь сервера: ${chunk.toString()}`));
});

const readStream = fs.createReadStream(__dirname + '/test.txt');
const zipper = zlib.createGzip();

readStream.pipe(zipper).pipe(req);