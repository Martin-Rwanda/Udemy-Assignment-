const express = require('express');
const app = express();


app.use('/users', (req, res, next) => {
    console.log('this is "/users" Middleware');
    res.send('<ul><li>John</li><li>Remy</li><li>Emmy</li></ul>');
});
app.use('/', (req, res, next) => {
    console.log('this is "/" Middleware');
    res.send('<h2>Hello, Welcome to our App!</h2>');
});

app.listen(3000);