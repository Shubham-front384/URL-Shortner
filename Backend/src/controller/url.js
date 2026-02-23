const urlModel = require("../models/url");
const { nanoid } = require("nanoid");

// Create Short URL
async function handleGenerateUrlLink(req, res) {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        msg: "URL is required.",
      });
    }

    // ✅ Generate ID inside function (VERY IMPORTANT)
    const shortId = nanoid(8);

    const urlInfo = await urlModel.create({
      shortUrl: shortId,
      originalUrl,
      visitHistory: [],
    });

    // ✅ Send clean response (frontend-friendly)
    return res.status(201).json({
      msg: "URL added successfully.",
      shortUrl: urlInfo.shortUrl,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: "Server error",
    });
  }
}

// Redirect to original URL
async function handleGenerateLink(req, res) {
  try {
    const { id } = req.params;

    const entry = await urlModel.findOneAndUpdate(
      { shortUrl: id },
      {
        $push: {
          visitHistory: {
            timestamp: Date.now(),
          },
        },
      },
      { new: true }
    );

    if (!entry) {
      return res.status(404).json({
        msg: "Short URL not found",
      });
    }

    return res.redirect(entry.originalUrl);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: "Server error",
    });
  }
}

// Get Analytics
async function handleAnalytic(req, res) {
  try {
    const { id } = req.params;

    const result = await urlModel.findOne({
      shortUrl: id,
    });

    if (!result) {
      return res.status(404).json({
        msg: "Short URL not found",
      });
    }

    return res.status(200).json({
      totalClicks: result.visitHistory.length,
      analytics: result.visitHistory,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: "Server error",
    });
  }
}

module.exports = {
  handleGenerateUrlLink,
  handleGenerateLink,
  handleAnalytic,
};