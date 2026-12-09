const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send(`
        <h1>DevOps CI/CD Project</h1>
        <h2>Dibya Lochan Pradhan</h2>
        <h3>Automatic CI/CD Deployment Successful - Version 2</h3>
        <p>GitHub | Jenkins | Docker | Node.js</p>
    `);
});

app.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

if (require.main === module) {
    app.listen(3000, "0.0.0.0", () => {
        console.log("Server running on port 3000");
    });
}

module.exports = app;

