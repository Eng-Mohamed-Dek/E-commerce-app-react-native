import express from 'express'
import path from 'path'
import { ENV } from './config/env.js';

const app = express();

const __dirname = path.resolve();

app.get("/backend-url", (req, res) => {
    res.status(200).json({
        message: "This is working perfectly"
    })
})

console.log(ENV)

// for deployment ready - make the react appplication static and serve it from the backend server
if(ENV.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../admin/dist")))  
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"))
    })
}

app.listen(ENV.PORT, () => {
    console.log(`server is up and running http://localhost:${ENV.PORT}`)
})