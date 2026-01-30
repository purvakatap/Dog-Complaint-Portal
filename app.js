// ===============================
// 1️⃣ IMPORTS
// ===============================
const express = require("express");
const fetch = require("node-fetch");
const FormData = require("form-data");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { Pool } = require("pg");

const app = express();

// ===============================
// 2️⃣ FOLDERS
// ===============================
const uploadDir = path.join(__dirname, "uploads", "videos");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ===============================
// 3️⃣ DATABASE
// ===============================
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "let_them_live",
  password: "postgres",
  port: 5432,
});

// ===============================
// 4️⃣ MIDDLEWARE
// ===============================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use("/uploads", express.static("uploads"));

// ===============================
// 5️⃣ ROUTES (PAGES)
// ===============================
app.get("/", (_, res) =>
  res.sendFile(path.join(__dirname, "home.html"))
);

app.get("/complain", (_, res) =>
  res.sendFile(path.join(__dirname, "complain.html"))
);

// ===============================
// 6️⃣ MULTER CONFIG
// ===============================
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, "uploads/videos"),
  filename: (_, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
});

// ===============================
// 7️⃣ AI DETECTION FUNCTION
// ===============================
async function detectDogWithAI(filePath) {
  try {
    const formData = new FormData();
    formData.append("media",fs.createReadStream(filePath));


    const response = await fetch("http://127.0.0.1:5001/detect", {
      method: "POST",
      body: formData,
      headers: formData.getHeaders(),
    });

    const result = await response.json();
    console.log("AI RESULT:", result);

    return result.dog === true;
  } catch (err) {
    console.error("AI ERROR → allowing upload:", err.message);
    return false; // fail-safe
  }
}

// ===============================
// 8️⃣ COMPLAINT SUBMIT
// ===============================
app.post("/complain", upload.single("media"), async (req, res) => {
  try {
    const { issue, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "File missing" });
    }

    const filePath = req.file.path;

    // AI CHECK
    const isDog = await detectDogWithAI(filePath);
    if (!isDog) {
      fs.unlinkSync(filePath);
      return res.status(400).json({
        error: "Uploaded file is not a dog image/video",
      });
    }

    const mediaUrl = `/uploads/videos/${req.file.filename}`;

    await pool.query(
      `INSERT INTO complaints (issue_type, description, media_url)
       VALUES ($1, $2, $3)`,
      [issue, description, mediaUrl]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ===============================
// 9️⃣ START SERVER
// ===============================
app.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
