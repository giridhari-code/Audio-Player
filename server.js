import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, "public")));

app.get("/songs", (req, res) => {
    const songsDir = path.join(__dirname, "songs");
    fs.readdir(songsDir, (err, files) => {
        if (err) return res.status(500).send("Error reading songs folder");
        res.json(files.filter(file => file.endsWith(".mp3")));
    });
});

app.use("/songs", express.static(path.join(__dirname, "songs")));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
