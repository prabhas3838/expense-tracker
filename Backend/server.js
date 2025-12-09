require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const connectDB = require("./config/db");
const auth=require("./routes/Authrouter");
const incomeroutes=require("./routes/Incomeroutes")
const expenseroutes=require("./routes/Expenseroutes")
const dashboardroutes=require("./routes/Dashboardroute")

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

connectDB();

app.use("/api/v1/auth",auth)
app.use("/api/v1/income",incomeroutes)
app.use("/api/v1/expense",expenseroutes)
app.use("/api/v1/expense",expenseroutes)
app.use("/api/v1/dashboard",dashboardroutes)


app.use("/uploads", express.static(path.join(__dirname, "uploads")));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`server running on port ${PORT}`));
