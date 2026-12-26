const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "DevOpsify server is running!",
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`DevOpsify server running on port ${PORT}`);
});
