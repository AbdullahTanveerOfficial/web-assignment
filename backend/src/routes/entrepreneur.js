const express = require("express");
const router = express.Router();

const protect = require("./middleware/authMiddleware");

const {
  createCampaign,
  getMyCampaigns,
  updateCampaign,
  deleteCampaign,
  getCampaignAnalytics,
  getCampaignBackers
} = require("../controllers/campaigncontroller");


/*
------------------------------------
Entrepreneur / Creator Routes
------------------------------------
These routes allow creators to manage their campaigns
*/


// Create a new campaign
router.post("/campaign", protect, createCampaign);


// Get all campaigns created by logged-in entrepreneur
router.get("/campaigns", protect, getMyCampaigns);


// Update a campaign
router.put("/campaign/:id", protect, updateCampaign);


// Delete a campaign
router.delete("/campaign/:id", protect, deleteCampaign);


// View analytics of a campaign
router.get("/campaign/:id/analytics", protect, getCampaignAnalytics);


// View list of backers for a campaign
router.get("/campaign/:id/backers", protect, getCampaignBackers);


module.exports = router;