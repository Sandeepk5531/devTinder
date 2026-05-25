const express = require("express");

const app = express();

app.use("/hello", (req, res) => {
  res.send("Hello  Hellooooooooo");
});

app.use("/test", (req, res) => {
  res.send("Hello from the server test");
});

app.use("/", (req, res) => {
  res.send("Hello from dashboard");
});

app.listen(3000, () => {
  console.log("server is successfully listing on port 3000");
});
