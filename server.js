const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const users = [
  { username: "admin", password: "1234" },
  { username: "worker", password: "abcd" }
];

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    res.json({ success: true, message: "Login Successful" });
  } else {
    res.json({ success: false, message: "Invalid Username or Password" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
