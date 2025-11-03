const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.post("/search", (req, res) => {
  const { filePath, keyword } = req.body;

  if (!filePath || !keyword) {
    return res.status(400).json({ error: "Please provide both filePath and keyword" });
  }

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  const data = fs.readFileSync(filePath, "utf8");
  const lines = data.split("\n");
  const matchedLines = lines
    .map((line, i) => (line.includes(keyword) ? `Line ${i + 1}: ${line}` : null))
    .filter(Boolean);

  res.json({
    keyword,
    occurrences: matchedLines.length,
    results: matchedLines.length ? matchedLines : ["No matches found"]
  });
});

app.listen(PORT, () => {
  console.log(`✅ MCP Server running on http://localhost:${PORT}`);
});
