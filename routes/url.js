const express = require("express");
const { handleNewShortURL } = require("../controllers/url");
const Url = require("../modals/url");
const router = express.Router();

router.post("/", handleNewShortURL);

router.get("/:shortId", async (req, res) => {
  try {
    const { shortId } = req.params;
    const doc = await Url.findOne({ shortId });
    if (!doc) {
      return res.status(404).send("Short URL not found");
    }

    // record visit
    doc.visitHistory.push({}); // defaults timestamp
    await doc.save();

    // redirect
    return res.redirect(doc.redirectURL);
  } catch (err) {
    console.error("Redirect error:", err);
    return res.status(500).send("Server error");
  }
});

module.exports = router;
