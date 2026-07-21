const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const ROLES = require("../constants/roles");

//ROTA PRINCIPAL OU INDEX

router.post("/", userController.create);

//ROTA PARA O AUTENTICATE USER

router.get("/profile", authenticate, (req, res) => {

    return res.json({
        success: true,
        data: req.user
    });

});

//ROTA PARA O ADMIN

router.get(
    "/admin-test",
    authenticate,
    authorize(ROLES.ADMIN),
    (req, res) => {

        return res.json({
            success: true,
            message: `Welcome administrator ${req.user.firstName}`
        });

    }
);

//ROTA PARA EMPLOYER

router.get(
    "/employer-test",
    authenticate,
    authorize(ROLES.EMPLOYER),
    (req, res) => {

        return res.json({
            success: true,
            message: `Welcome employer ${req.user.firstName}`
        });

    }
);

//ROTA PARA CANDIDATE

router.get(
    "/candidate-test",
    authenticate,
    authorize(ROLES.CANDIDATE),
    (req, res) => {

        return res.json({
            success: true,
            message: `Welcome candidate ${req.user.firstName}`
        });

    }
);

module.exports = router;