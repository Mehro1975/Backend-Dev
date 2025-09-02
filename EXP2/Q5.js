const fs = require('fs');

const filename = 'not_found.txt';

const readStream = fs.createReadStream(filename, { encoding: 'utf8' });

readStream.on('error', (err) => {
    console.error('Oops! Error occurred while reading file:', err.message);
});
readStream.on('data', (chunk) => {
    console.log('File data:', chunk);
});
