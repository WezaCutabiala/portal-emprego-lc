const express = require("express");

const router = express.Router();

const controller = require("../controllers/adminController");

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const ROLES = require("../constants/roles");

router.get(
"/dashboard",
authenticate,
authorize(ROLES.ADMIN),
controller.dashboard
);

router.delete(
"/candidate/:id",
authenticate,
authorize(ROLES.ADMIN),
controller.deleteCandidate
);

router.delete(
"/employer/:id",
authenticate,
authorize(ROLES.ADMIN),
controller.deleteEmployer
);

module.exports = router;