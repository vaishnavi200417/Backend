const express = require("express");
const router = express.Router();
const { sql } = require("../db");

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await sql.query`
      SELECT *
      FROM dbo.[User]
      WHERE UserName = ${username}
      AND Password = ${password}
    `;

    if (result.recordset.length > 0) {
      res.json({
        success: true,
        message: "Login Successful",
        user: result.recordset[0]
      });
    } else {
      res.status(401).json({
        success: false,
        message: "Invalid Username or Password"
      });
    }

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

module.exports = router;