const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Helper: Promise delay
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Helper: Promise data
function getDataWithPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 1, name: "Murat" };
      resolve(data);
    }, 1000);
  });
}

app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

app.get("/callback", (req, res) => {
  setTimeout(() => {
    const data = { id: 1, name: "Murat" };
    res.json(data);
  }, 1000);
});

app.get("/promise", (req, res) => {
  getDataWithPromise()
    .then((data) => res.json(data))
    .catch(() => res.status(500).json({ error: "Promise step failed" }));
});

app.get("/async", async (req, res) => {
  try {
    const data = await getDataWithPromise();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Async step failed" });
  }
});

app.get("/file", async (req, res) => {
  try {
    const content = await fs.promises.readFile("data.txt", "utf8");
    res.json({ fileContent: content });
  } catch {
    res.status(500).json({ error: "File read failed" });
  }
});

app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(500);
    steps.push("Login complete");

    await simulateDelay(500);
    steps.push("Fetched user data");

    await simulateDelay(500);
    steps.push("Rendered UI");

    res.json({ steps });
  } catch {
    res.status(500).json({ error: "Chain step failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
