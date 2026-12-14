const http = require("http");

const version = process.env.APP_VERSION || "1.0";
const title = process.env.APP_TITLE || "Cats vs Dogs";

const server = http.createServer((req, res) => {
    if (req.url === "/health") {
        res.writeHead(200, {"Content-Type": "text/plain"});
        return res.end("OK");
    }

    res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
    res.end(`
<!DOCTYPE html>
<html>
<head>
<title>Cats vs Dogs</title>
<style>
* { box-sizing: border-box; }
body {
    font-family: Arial, sans-serif;
    background: #eef2ff;
    text-align: center;
    padding: 60px 20px;
    color: #1e293b;
}
.container {
    max-width: 750px;
    margin: auto;
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 10px 35px #00000015;
}
h1 { font-size: 42px; }
.cards {
    display: flex;
    justify-content: center;
    gap: 25px;
    margin: 35px 0;
}
.card {
    width: 45%;
    background: #f8fafc;
    padding: 25px;
    border-radius: 15px;
}
.animal { font-size: 75px; }
button {
    padding: 14px 30px;
    border: none;
    border-radius: 8px;
    color: white;
    cursor: pointer;
    font-size: 17px;
}
.cat { background: #7c3aed; }
.dog { background: #2563eb; }
.version {
    background: #dcfce7;
    color: #166534;
    padding: 12px;
    border-radius: 8px;
}
footer { color: #64748b; margin-top: 25px; }
</style>
</head>
<body>
<div class="container">
    <h1>${title}</h1>
    <p>Choose your favourite pet and cast your vote today!</p>
    <div class="version">
        Application Version: ${version} | Kubernetes Deployment
    </div>
    <div class="cards">
        <div class="card">
            <div class="animal">&#128049;</div>
            <h2>Cats</h2>
            <h3 id="cats">0</h3>
            <button class="cat" onclick="vote('cats')">Vote for Cats</button>
        </div>
        <div class="card">
            <div class="animal">&#128054;</div>
            <h2>Dogs</h2>
            <h3 id="dogs">0</h3>
            <button class="dog" onclick="vote('dogs')">Vote for Dogs</button>
        </div>
    </div>
    <p id="message">Choose your favourite!</p>
    <footer>
        Automatically deployed using GitHub Actions CI/CD
        <br>Developed by Angel Blessy
    </footer>
</div>
<script>
function vote(animal) {
    const count = document.getElementById(animal);
    count.textContent = Number(count.textContent) + 1;
    document.getElementById("message").textContent =
        "Thank you for voting for " + animal + "!";
}
</script>
</body>
</html>
`);
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Cats vs Dogs application running on port 3000");
});


