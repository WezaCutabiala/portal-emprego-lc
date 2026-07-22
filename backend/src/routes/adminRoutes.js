const express = require("express");
const router = express.Router();

const controller = require("../controllers/adminController");
const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorizeMiddleware");
const ROLES = require("../constants/roles");

// LISTAR E PESQUISAR UTILIZADORES
router.get(
    "/users",
    authenticate,
    authorize(ROLES.ADMIN),
    controller.getUsers // Corrigido para corresponder a async getUsers(req, res)
);

router.get(

    "/candidate/:id",

    authenticate,

    authorize(ROLES.ADMIN),

    controller.getCandidate

);

// SUSPENDER / ATIVAR
router.put(
    "/user/:id/status",
    authenticate,
    authorize(ROLES.ADMIN),
    controller.updateStatus // Corresponde a async updateStatus(req, res)
);

// ELIMINAR CANDIDATO
router.delete(
    "/candidate/:id",
    authenticate,
    authorize(ROLES.ADMIN),
    controller.deleteCandidate // Corrigido para corresponder a async deleteCandidate(req, res)
);

// ELIMINAR EMPREGADOR
router.delete(
    "/employer/:id",
    authenticate,
    authorize(ROLES.ADMIN),
    controller.deleteEmployer // Corrigido para corresponder a async deleteEmployer(req, res)
);

// DASHBOARD
router.get(
    "/dashboard",
    authenticate,
    authorize(ROLES.ADMIN),
    controller.dashboard // Corresponde a async dashboard(req, res)
);

module.exports = router;
