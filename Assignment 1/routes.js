const requestHandler = (req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Enter Your Name</title></head>');
        res.write('<body>');
        res.write('<h2>Hello, Welcome to our App!</h2>');
        res.write('<h3>Here are some Users</h3>');
        res.write('<ul><li>John</li><li>Remy</li><li>Emmy</li></ul>');
        res.write('<form action="/create-user" method="POST"><input type="text" name="username"><button type="submit">Create User</button></form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }
    if (url === '/create-user' && method === 'POST') {
        const body = [];

        req.on('data', myData => {
            body.push(myData);;
        });

        return req.on('end', () => {
            const parseData = Buffer.concat(body).toString();
            const username = parseData.split('=')[1];
            res.setHeader('Content-Type', 'text/html');
            console.log(username);
            res.write('<html>');
            res.write('<head><title>Your Name</title></head>');
            res.write('<body>');
            res.write(`<h2>Your User name : ${username}</h2>`);
            res.write('</body>');
            res.write('</html>');
            res.statusCode = 302;
            return res.end();
        })
    }
}

module.exports = requestHandler;