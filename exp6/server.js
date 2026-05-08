
const http = require('http');
const querystring = require('querystring');

const server = http.createServer((req, res) => {

    // Show Form
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end(`
        <html>
        <head>
            <title>User Form</title>
            <style>
                body {
                    font-family: Arial;
                    background: linear-gradient(to right, #4facfe, #00f2fe);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }

                .container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    width: 350px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.2);
                }

                h2 {
                    text-align: center;
                }

                input {
                    width: 100%;
                    padding: 8px;
                    margin: 5px 0 15px 0;
                    border-radius: 5px;
                    border: 1px solid #ccc;
                }

                button {
                    width: 100%;
                    padding: 10px;
                    margin-top: 10px;
                    border: none;
                    border-radius: 5px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                }

                .get-btn {
                    background: #28a745;
                }

                .post-btn {
                    background: #007bff;
                }

                button:hover {
                    opacity: 0.9;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <h2>User Details</h2>

                <!-- GET Form -->
                <form method="GET">
                    <input type="text" name="name" placeholder="Name" required>
                    <input type="number" name="age" placeholder="Age" required>
                    <input type="date" name="dob" required>
                    <input type="text" name="course" placeholder="Course" required>
                    <input type="text" name="year" placeholder="Year" required>
                    <button class="get-btn" type="submit">Submit (GET)</button>
                </form>

                <br>

                <!-- POST Form -->
                <form method="POST">
                    <input type="text" name="name" placeholder="Name" required>
                    <input type="number" name="age" placeholder="Age" required>
                    <input type="date" name="dob" required>
                    <input type="text" name="course" placeholder="Course" required>
                    <input type="text" name="year" placeholder="Year" required>
                    <button class="post-btn" type="submit">Submit (POST)</button>
                </form>
            </div>
        </body>
        </html>
        `);
    }

    // Handle GET with data
    else if (req.method === 'GET' && req.url.includes('?')) {
        const query = req.url.split('?')[1];
        const data = querystring.parse(query);

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h2>GET Request Received</h2>
            Name: ${data.name} <br>
            Age: ${data.age} <br>
            DOB: ${data.dob} <br>
            Course: ${data.course} <br>
            Year: ${data.year}
        `);
    }

    // Handle POST
    else if (req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const data = querystring.parse(body);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <h2>POST Request Received</h2>
                Name: ${data.name} <br>
                Age: ${data.age} <br>
                DOB: ${data.dob} <br>
                Course: ${data.course} <br>
                Year: ${data.year}
            `);
        });
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end("Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});