const express = require("express");
const app = express();
const tasks = require("./routers/tasks");
require("dotenv").config()
const connectDB = require("./db/connect");
const notfound = require('./middleware/not-found')
app.use(express.static('./public'));
app.use(express.json());

const port = process.env.PORT || 3000;

const start = async () =>{
  try {
    await connectDB (process.env.MONGO_URI)
    app.listen(port, () => {
  console.log("Server is listening on port 3000");
});
  }
  catch (err) {
    console.log(err);
  }
}


app.use("/api/v1/tasks", tasks);
app.use(notfound)

start();