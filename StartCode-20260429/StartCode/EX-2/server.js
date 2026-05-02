// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    // //here we use if else
    // if (url === '/' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`
    //         <html>
    //             <head><title>Home</title></head>
    //             <body>
    //                 <h1>Welcome to the Home Page</h1>
    //                 <p>This is a simple Node.js server.</p>
    //             </body>
    //         </html>
    //     `);
    // }
    // else if(method === 'GET' && url === '/about'){
    //     res.writeHead(200,{'Content-Type':'text/html'});
    //     return res.end(`
    //         <html>
    //             <p>About us: at CADT, we love node.js</p>
    //         </html>
    //     `)
    // }
    // else if(method === 'GET' && url === '/contact-us'){
    //     res.writeHead(200,{'Content-Type':'text/html'});
    //     return res.end(`
    //         <html>
    //             <p>Contact us: leanggel08@gmail.com</p>
            
    //         </html>
    //     `)
    // }
    // else if(method === 'GET' && url === '/product'){
    //     res.writeHead(200,{'Content-Type':'text/html'});
    //     return res.end(`
    //         <html>
    //             <p>Buy one get one</p>
    //         </html>
    //     `)
    // }
    // else if(method === 'GET' && url === '/projects'){
    //     res.writeHead(200,{'Content-Type':'text/html'});
    //     return res.end(`
    //         <html>
    //             <p>Here are our awesome projects</p>
    //         </html>
    //     `)
    // }
    // else {
    //     res.writeHead(404, { 'Content-Type': 'text/plain' });
    //     return res.end('404 Not Found');
    // }

    // here we use swtich case
    switch(true){
        case method === 'GET' && url === '/':
            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Welcome to the Home Page</h1>
                        <p>This is a simple Node.js server.</p>
                    </body>
                </html>
            `);
            
        case method === 'GET' && url === '/about':
            res.writeHead(200,{'Content-Type':'text/html'});
            return res.end(`
                <html>
                    <p>About us: at CADT, we love node.js</p>
                </html>
            `)
        
        case method === 'GET' && url ==='/contact-us':
            res.writeHead(200,{'Content-Type':'text/html'});
            return res.end(`
                <html>
                    <p>Contact us: <a href="mailto:leanggek08@gmail.com">Send Gmail to us</a></p>
                
                </html>
            `)
        case method === 'GET' && url === '/product':
            res.writeHead(200,{'Content-Type':'text/html'});
            return res.end(`
                <html>
                    <p>Buy one get one</p>
                </html>
            `)
        
        case method === 'GET' && url === '/projects':
            res.writeHead(200,{'Content-Type':'text/html'});
            return res.end(`
                <html>
                    <p>Here are our awesome projects</p>
                </html>
            `)
        
        default:
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Not Found');
            
    }
});




server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});

