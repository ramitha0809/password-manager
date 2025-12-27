const http = require('http');

const data = JSON.stringify({
    serviceName: 'test',
    username: 'test',
    password: 'test'
});

const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/passwords',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    res.on('data', (d) => {
        console.log('BODY:', d);
    });
});

req.on('error', (error) => {
    console.error('ERROR:', error);
});

req.write(data);
req.end();
