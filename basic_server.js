// Status Code          Memory
// 200                  OK
// 201                  Create
// 400                  Bad Request
// 401                  Unauthorized
// 403                  Forbidden
// 404                  Not Found
// 500                  Internal Server Errorwe
// 202                  Accepted
// 204                  No Content 
// 304                  Not Modified






// import http from 'http'; //esm
// //const http = require('http'); //commonjs

// //create basic http server
// const server = http.createServer((req, res) => {
//     console.log('Hello World');
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end("Welcome from server");
// });

// server.listen(3000, "127.0.0.1", () => {
//     console.log('Server is running ...');
// });







import http from "http";  // ESM  HTTP:-HyperText Transfer Protocol
//const http = require("http");// commonjs
const data = fs.readFileSync("index.html");
// create basic http server 

const server = http.createServer ((req , res)=>{
    console.log("Hello World");


    const order ={
        orderId : 10987,
        username : "Mahi Gupta",
        source : "Ghaziabad" ,
        destination: "Noida" ,                   
    }


    const data = fs.readFileSync("index.html");
    console.log(`${data}`);

    res.writeHead(200, {
        "Content-Type":"application/html",
        "custom-header":"Hello ECE"
    });



     // we can share three types of data sets text(plain) , JSON , HTML
     res.end(JSON.stringify(order));


    // res.statusCode = 200;
    // res.setHeader("Content-Type", "text/html"); // we can share three types of data sets text(plain) , JSON , HTML 
    // res.end("Welcome from Server");
});


server.listen(3000, "127.0.0.1", ()=>{
    console.log("Server is running....");

});