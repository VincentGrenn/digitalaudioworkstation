import http from "http";

const PORT = 5000;

const Server = http.createServer((req, res) => {
    if (req.method === "GET") {
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify({
            message: "OK"
        }));
    }
});

Server.listen(PORT, () => {
    console.log("Hello server!");
});