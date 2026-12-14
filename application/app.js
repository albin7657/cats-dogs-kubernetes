const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || "v1";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/info", (req, res) => {
  res.json({
    application: "Cats vs Dogs",
    version: VERSION,
    status: "running"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Cats vs Dogs ${VERSION} running on port ${PORT}`);
});
