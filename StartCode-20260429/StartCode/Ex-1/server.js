const http = require('http');
const server = http.createServer((req,res)=>{
    res.write('Hello world');
    return res.end();
});
server.listen(3000,()=>{
    console.log('Server run in local host 3000');
})