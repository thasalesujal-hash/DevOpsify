const express = require("express");

const app = express();
const PORT = 5000;

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "DevOpsify API updated successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`DevOpsify server running on port ${PORT}`);
});

