const { Transform } = require('stream');

class UpperCaseStream extends Transform {
    _transform(chunk, encoding, callback) {
        const result = chunk.toString().toUpperCase();
        this.push(result);
        callback();
    }
}

class StatsStream extends Transform {
    _transform(chunk, encoding, callback) {
        const text = chunk.toString().trim();
        const charCount = text.length;
        const wordCount = text ? text.split(/\s+/).length : 0; 
        
        this.push(`${text}\n[Статистика -> Символів: ${charCount}, Слів: ${wordCount}]\n\n`);
        callback();
    }
}

class ColorStream extends Transform {
    constructor(options) {
        super(options);
        this.dictionary = options.dictionary || {}; 
        this.resetColor = '\x1b[0m';
        this.numberColor = '\x1b[33m'; 
    }

    _transform(chunk, encoding, callback) {
        let text = chunk.toString();

        text = text.replace(/\b(\d+)\b/g, `${this.numberColor}$1${this.resetColor}`);

        for (const [word, color] of Object.entries(this.dictionary)) {
            const regex = new RegExp(`\\b(${word})\\b`, 'gi');
            text = text.replace(regex, `${color}$1${this.resetColor}`);
        }

        this.push(text);
        callback();
    }
}

const colorDict = {
    'error': '\x1b[31m',   // Червоний
    'success': '\x1b[32m', // Зелений
    'node': '\x1b[36m'     // Блакитний
};

const upperStream = new UpperCaseStream();
const statsStream = new StatsStream();
const colorStream = new ColorStream({ dictionary: colorDict });

process.stdin.pipe(upperStream).pipe(process.stdout);
process.stdin.pipe(statsStream).pipe(process.stdout);
process.stdin.pipe(colorStream).pipe(process.stdout);

console.log('Введіть текст (наприклад: "node found 10 errors and 1 success"):');