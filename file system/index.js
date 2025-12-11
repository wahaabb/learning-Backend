const fs = require('fs');

fs.readFile("Hi.txt",'utf8', function (err,data) {
    if (err) console.error(err.message);
    else console.log(data);
});
