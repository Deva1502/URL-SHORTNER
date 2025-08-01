const { nanoid } = require("nanoid");
const Url = require("../modals/url");

function isValidHttpUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

async function handleNewShortURL(req, res) {
  try {
    console.log("incoming body:", req.body);
    // accept either field
    const redirectURL = req.body.redirectURL || req.body.url;
    if (!redirectURL) {
      return res.status(400).json({ error: "Missing redirectURL in body" });
    }
    if (!isValidHttpUrl(redirectURL)) {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    const shortId = nanoid(7);
    await Url.create({
      shortId,
      redirectURL,
      visitHistory: [],
    });

    return res.status(201).json({ id: shortId });
  } catch (err) {
    console.error("Error in handleNewShortURL:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}


module.exports = {
  handleNewShortURL,
};
