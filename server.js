const http = require("http");
const fs = require("fs");
const url = require("url");
const math = require("./mathOperations"); // Import custom module

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    // Serve index.html
    fs.readFile("index.html", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error loading index.html");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  } else if (req.url.startsWith("/calculate")) {
    const query = url.parse(req.url, true).query;
    const num1 = parseFloat(query.num1);
    const num2 = parseFloat(query.num2);
    const operation = query.operation;

    let result;

    switch (operation) {
      case "add":
        result = math.add(num1, num2);
        break;
      case "subtract":
        result = math.subtract(num1, num2);
        break;
      case "multiply":
        result = math.multiply(num1, num2);
        break;
      case "divide":
        result = math.divide(num1, num2);
        break;
      default:
        result = "Invalid Operation!";
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`<h1>Result: ${result}</h1><a href="/">Go Back</a>`);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
