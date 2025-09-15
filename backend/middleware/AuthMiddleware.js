const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
    // Header मधून token घ्या
    const token = req.header("Authorization");

    // Token नसेल तर access deny
    if (!token) {
        
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    try {
        // Token verify करा
        const verified = jwt.verify(token.replace("Bearer ", ""), process.env.JWT); 
          console.log("✅ Verified user:", verified); 
        req.user = verified; // ✅ verified user info पुढच्या function ला देतो
        next();
    } catch (err) {
        res.status(400).json({ message: "Invalid Token" });
    }
};
