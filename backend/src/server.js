import express from 'express'
import path from 'path'
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';
import { clerkMiddleware } from '@clerk/express';
import { serve } from "inngest/express";
import { inngest, functions } from './config/inngest.js';
import { setServers } from "dns/promises";
setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

const __dirname = path.resolve();

app.use(express.json());
// check for auth - req.auth will be added by the clerk middleware if the user is authenticated
app.use(clerkMiddleware())
app.use("/api/inngest", serve({ client: inngest, functions }));

app.get("/backend-url", (req, res) => {
    res.status(200).json({
        message: "This is working perfectly"
    })
})

// for deployment ready - make the react appplication static and serve it from the backend server
// if(ENV.NODE_ENV === "production") {
//     app.use(express.static(path.join(__dirname, "../admin/dist")))  
//     app.get("/{*any}", (req, res) => {
//         res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"))
//     })
// }
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin/dist/index.html"));
  });
}

app.listen(ENV.PORT, "0.0.0.0", () => {
    console.log(`server is up and running http://localhost:${ENV.PORT}`)
    connectDB();    
})