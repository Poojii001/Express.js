//express js server setup
const express = require("express")

const app = express()

app.get("", (req, res) => {
    res.send("<h1>Hello from server</h1>")
})

app.listen(8000, () => console.log("Server is running at http://localhost:8000"))

//simple routing
