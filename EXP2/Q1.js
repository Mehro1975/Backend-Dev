const fs = require('fs');          
const path = require('path');      

const filename = 'data.txt';

const filePath = path.join(__dirname, filename);
if (fs.existsSync(filePath)) {
    const readStream = fs.createReadStream(filePath, 'utf8'); 
    readStream.on('data', (chunk) => {
        console.log('File data:', chunk);
    });
    readStream.on('end', () => {
        console.log('Finished reading the file.');
    });
    readStream.on('error', (err) => {
        console.error('Error while reading the file:', err.message);
    });
} else {
    console.error('File does not exist. Please make sure data.txt is present.');
}
