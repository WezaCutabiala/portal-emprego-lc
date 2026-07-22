const express = require("express");

const router = express.Router();

const candidateController = require("../../controllers/candidateController");

const authenticate = require("../../middleware/authMiddleware");
const authorize = require("../../middleware/authorizeMiddleware");

const ROLES = require("../../constants/roles");

router.get(
    "/profile",
    authenticate,
    authorize(ROLES.CANDIDATE),
    candidateController.getProfile
);

router.put(
    "/profile",
    authenticate,
    authorize(ROLES.CANDIDATE),
    candidateController.saveProfile
);

router.delete(
    "/profile",
    authenticate,
    authorize(ROLES.CANDIDATE),
    candidateController.deleteProfile
);


// Empregador recebe lista de todos os candidatos cadastrados

router.get(

"/list",

authenticate,

authorize(ROLES.EMPLOYER),

candidateController.list

);

router.get(

"/:id",

authenticate,

authorize(ROLES.EMPLOYER, ROLES.ADMIN),

candidateController.get

);



module.exports = router;