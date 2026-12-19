//there are two type of routing:- 1. File based routing 2. resource based routing
import http from "http";
import fs from "fs";
const homePage = fs.readFileSync("home.html");

const server = http.createServer((req, res) => {
    console.log("Home Page Not Found");
    console.log(req.url);
   // res.end("Welcome from server");
    if(req.url == "/"){
        res.end(homePage.replace("{{%content%}}", "Welcome to Home Page"));
       // res.end("Hello from home route");
    }else if(req.url == "/about"){
       // res.end("About Page");
    }
    else if (req.url == "/contact"){
        res.end("Contact Page");
    }else{
        res.end("Page Not Found");
    }  


    }
);

server.listen(3000, () => {
    console.log("Server is  running ");


    
});


 