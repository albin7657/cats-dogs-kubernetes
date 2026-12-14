const http = require("http");
const { spawn } = require("child_process");

const server = spawn(process.execPath, ["app.js"], {
  cwd: __dirname,
  env: {
    ...process.env,
    PORT: "3001",
    APP_VERSION: "test"
  }
});

let output = "";

server.stdout.on("data", (data) => {
  output += data.toString();
});

server.stderr.on("data", (data) => {
  output += data.toString();
});

function fail(message) {
  console.error("TEST FAILED:", message);
  console.error(output);
  server.kill();
  process.exit(1);
}

setTimeout(() => {
  http.get("http://127.0.0.1:3001/api/info", (res) => {
    let body = "";

    res.on("data", (chunk) => {
      body += chunk;
    });

    res.on("end", () => {
      try {
        if (res.statusCode !== 200) {
          fail(`Expected HTTP 200, received ${res.statusCode}`);
        }

        const data = JSON.parse(body);

        if (data.application !== "Cats vs Dogs") {
          fail("Application name is incorrect");
        }

        if (data.version !== "test") {
          fail("Application version is incorrect");
        }

        if (data.status !== "running") {
          fail("Application status is incorrect");
        }

        console.log("TEST PASSED: Cats vs Dogs API is working correctly.");
        server.kill();
        process.exit(0);
      } catch (error) {
        fail(error.message);
      }
    });
  }).on("error", (error) => {
    fail(error.message);
  });
}, 2000);