const fs = require('fs');

const filename = 'output.txt';
const writeStream = fs.createWriteStream(filename, { encoding: 'utf8' });

writeStream.write('Hello, Node.js!', 'utf8');

writeStream.on('finish', () => {
    console.log('Data was written successfully to output.txt');
});

writeStream.end();

writeStream.on('error', (err) => {
    console.error('Error writing to the file:', err.message);
});
