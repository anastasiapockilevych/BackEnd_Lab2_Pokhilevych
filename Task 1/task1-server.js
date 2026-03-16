const http = require('http');

const server = http.createServer((req, res) => {
    const baseURL = `http://${req.headers.host}`;
    const reqUrl = new URL(req.url, baseURL);

    const name = reqUrl.searchParams.get('name');

    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    if (name) {
        res.end(`Hello ${name}`);
    } else {
        res.end('You should provide name parameter');
    }
});

server.listen(3000, () => {
    console.log('Завдання 1: Сервер запущено на http://localhost:3000');
    console.log('Спробуй перейти за посиланням: http://localhost:3000/?name=Anastasiia');
});
