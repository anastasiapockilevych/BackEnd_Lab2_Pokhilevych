const http = require('http');
const fs = require('fs');
const zlib = require('zlib');

const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        const writeStream = fs.createWriteStream('received_and_unzipped.txt');
        const unzipper = zlib.createGunzip();

        req.pipe(unzipper).pipe(writeStream);

        writeStream.on('finish', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Файл успішно отримано, розпаковано і збережено на сервері!');
        });
    }
});

server.listen(3001, () => console.log('Завдання 2: Сервер запущено на порту 3001'));
