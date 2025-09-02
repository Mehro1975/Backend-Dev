const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("File not found or error reading file.");
    return;
  }
  console.log(data);
});
