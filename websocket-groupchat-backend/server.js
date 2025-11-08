var express=require("express");
var app=express();
var cors = require("cors");
app.use(cors());
var http=require("http");
var server=http.createServer(app);
const {Server}=require("socket.io")
var io=new Server(server,{
    cors:{
        origin: "http://localhost:5173"
    }
});
let users = {};
app.use(express.static(__dirname + "/public"));

io.on("connection",function(socket){
    console.log("Connection Received");
    socket.on("Message Received", function(msg){
        console.log(msg);
        users[socket.id] = msg.username;
        msg.users = users;
        io.emit("Message Received",msg)
    });
    socket.on("disconnect",function(msg){
        let leftusername = users[socket.id];
        delete users[socket.id];
        // console.log(msg);
        // console.log(users);
        io.emit("Message Received",{message:"left",username:leftusername,users});
    });
    socket.on("personalchat",function(msg){
        console.log(msg);
        console.log(socket.id)
        io.to(msg.socid).emit("personalmessage",{...msg,senderId:socket.id})
    })
});

server.listen(4100,()=>{
    console.log("Server running on 4100")
})