//express js server setup
// const express = require("express")

// const app = express()

// app.get("", (req, res) => {
//     res.send("<h1>Hello from server</h1>")
// })

// app.listen(8000, () => console.log("Server is running at http://localhost:8000"))

//simple routing
// const express = require("express")

// const app = express()


// app.get("", (req, res) => {
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/about", (req, res) => {
//     res.send("<h1>This is about Page</h1>")
// })

// app.get("/profile", (req, res) => {
//     res.send("<h1>This is Profile Page</h1>")
// })

// app.get("/contact", (req, res) => {
//     res.send("<h1>This is Contact Us Page</h1>")
// })

// app.use((req, res) => {
//     res.status(404).send("<h1>404!Page Not Found</h1>")
// })

// app.listen(8000, () => console.log("Server running at http://localhost:8000"))


//Request Parameter and query parameter
// const express = require("express")

// const app = express()

// app.get("",(req,res)=>{
//     res.send("<h1>This is Home Page</h1>")
// })

// //http:localhost:8000/profile/Nitish/Trainer/176800=>request parameter

// app.get("/profile/:name/:dsg/:salary",(req,res)=>{
//     //console.log(req.params)=>used to get the value
//     res.send(`
//         <h1>This is Profile Page</h1>
//         ${req.params.name?`<h1>Name:${req.params.name}</h1>`:""}
//         ${req.params.dsg?`<h1>Designation:${req.params.dsg}</h1>`:""}
//         ${req.params.salary?`<h1>Salary:${req.params.salary}</h1>`:""}
//         `)
// })

// //http:localhost:8000/contact?name=Kamal&dsg=Student&salary=23490
// app.get("/contact", (req, res) => {
//     console.log(req.query)   //used to get the value
//     res.send(`<h1>This is Contact Us Page</h1>
//         ${req.query.name?`<h1>Name:${req.query.name}</h1>`:""}
//         ${req.query.dsg?`<h1>Designation:${req.query.dsg}</h1>`:""}
//         ${req.query.salary?`<h1>Salary:${req.query.salary}</h1>`:""}
//         `)
// })

// app.listen(8000,()=>console.log("Server Running at http://localhost:8000"))



//Server Serving JSON Data     =>Agr server se data send krvana ho
// const express = require("express")

// const app = express()

// app.get("", (req, res) => {
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/data", (req, res) => {
//     let data = [
//         { id: 1001, name: "Pooja", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//         { id: 1002, name: "Harsh", dsg: "Student", salary: 18780, city: "Noida", state: "UP" },
//         { id: 1003, name: "Palak", dsg: "Student", salary: 18900, city: "Noida", state: "UP" },
//         { id: 1004, name: "Kajal", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//         { id: 1005, name: "Anu", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//     ]
//     res.send(data)
// })
// app.use((req, res) => {
//     res.status(404).send("<h1>404! Page Not Found</h1>")
// })

// app.listen(8000, () => console.log("Server Running at http://localhost:8000"))



//File read krke data bhejna hh
// const express = require("express")
// const fs = require("fs")
// const app = express()

// app.get("", (req, res) => {
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/data", (req, res) => {
//     let data= fs.readFileSync("data.json","utf-8")
//     res.send(JSON.parse(data))
// })
// app.use((req, res) => {
//     res.status(404).send("<h1>404! Page Not Found</h1>")
// })

// app.listen(8000, () => console.log("Server Running at http://localhost:8000"))


// const express = require("express")
//app.set('view engine','hbs')
// const app = express()

// app.get("", (req, res) => {
//     const name = "Pooja Pal"
//     const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
//     let data = [
//         { id: 1001, name: "Pooja", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//         { id: 1002, name: "Harsh", dsg: "Student", salary: 18780, city: "Noida", state: "UP" },
//         { id: 1003, name: "Palak", dsg: "Student", salary: 18900, city: "Noida", state: "UP" },
//         { id: 1004, name: "Kajal", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//         { id: 1005, name: "Anu", dsg: "Student", salary: 12309, city: "Lucknow", state: "Uttar Pradesh" },
//     ]
//     res.render("index.hbs", {
//         name: name,
//         arr: arr,
//         data: data
//     })
// })

// app.use((req, res) => {
//     res.status(404).send("<h1>404! Page Not Found</h1>")
// })

// app.listen(8000, () => console.log("Server Running at http://localhost:8000"))



//home.hbs
const express = require("express")
const bodyParser = require("body-parser")
const encoder = new bodyParser.urlencoded()  //middleware
const app = express()
//app.set('view engine', 'hbs')
app.use("/public", express.static("public"))

app.get("", (req, res) => {
    res.render("home.hbs",{
        show:false,
        output:""
    })
})
app.post("",encoder,(req,res)=>{    // as a middleware encoder ko pass ke denge
    console.log(req.body)
    if(req.body.option==="1")
        var output = req.body.message.split("").reverse().join("")
    else
        var output = req.body.message.split(" ").reverse().join(" ")
    res.render("home.hbs",{
        show:true,
        output:output
    })
})

app.listen(8000, () => console.log("Server Running at http://localhost:8000"))