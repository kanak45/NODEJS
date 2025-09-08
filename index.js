// const express = require("express");

// const app = express();

// app.get("/", (req,res) => {
//     return res.send("Hello from Home Page");
// });

// app.get('/about', (req,res)=> {
//     return res.send(`Hello ${req.query.name} and you are ${req.query.age} `);
// })



// app.listen(8000, ()=> console.log("Server Started!"))

const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

//midleware plugin
app.use(express.urlencoded({extended: false}));

app.use((req, res, next) => {
    console.log("Heloo from middleware 1");
    req.myUserName = "KanakPandey"
    next();
});

app.use((req,res,next)=> {
    console.log("Hello from middleware 2", req.myUserName);
    //return res.end("Hey");
    next();
})

// routes
app.get("/users", (req,res)=> {
const html = `
    <ul>
        ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
    </ul>
    `;
 res.send(html);
    
});

//Rest API
app.get("/api/users", (req,res)=>{
    return res.json(users);
});

app.route("/api/users/:id")
.get((req,res)=>{
    const id = Number(req.params.id);
    const user = users.find((user)=> user.id === id);
    return res.json(user);
})
.patch((req,res)=> {
    //toDo edit user with id
    return res.json({status: "pending"});
})
.delete ((req,res)=>{
    //ToDo delete user with id
return res.json({status:"Pending"});
});

app.post("/api/users",(req,res) => {
    //ToDo: Create new user
    const body = req.body;  //middleware to read body data (this will push all the data we get in body in the form of object)
    users.push({...body, id: users.length +1 });  //pushing the body data in the users array
    //console.log("Body",body);
    fs.writeFile('MOCK_DATA.json', JSON.stringify(users), (err, data) => {
    return res.json({status: "success", id: users.length });
});
});
// app.get("/api/users/:id", (req,res) => {
//     const id = Number(req.params.id); 
//     const user = users.find((user)=> user.id === id);
//     return res.json(user);
// });

// app.patch("/api/users/:id", (req,res) => {
//     //toDo edit user with id
//     return res.json({status: "pending"});
// });

// app.delete("/api/users//:id", (req,res)=>{
//     //ToDo delete user with id
//     return res.json({status:"Pending"});
// })

app.listen(PORT, () => console.log(`server is started at port ${PORT}`));
