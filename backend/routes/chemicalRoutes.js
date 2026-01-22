const express = require("express");
const router = express.Router();
const {
  addChemical,
  getChemicals
} = require("../controllers/chemicalController");

router.post("/", addChemical);
router.get("/", getChemicals);

module.exports = router;
