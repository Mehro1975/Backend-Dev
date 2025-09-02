console.log('Please enter your name:');

process.stdin.setEncoding('utf8');

process.stdin.on('data', function(data) {

    const name = data.trim();

    console.log(`Hello, ${name}!`);

    process.stdin.end();
});
