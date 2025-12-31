const router = require("express").Router();
const controller = require("../controllers/lead.controller");
const { validateLead } = require("../middlewares/validation.middleware");

router.post("/", validateLead, controller.createLead);
router.get("/", controller.getAllLeads);
router.get("/counts", controller.getLeadCounts);
router.patch("/:id/status", controller.updateLeadStatus);
router.delete("/:id", controller.deleteLead);

module.exports = router;
