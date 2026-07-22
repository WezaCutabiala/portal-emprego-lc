const express=require("express");

const router=express.Router();

const controller=require("../controllers/companyController");

const authenticate=require("../middleware/authMiddleware");

const authorize=require("../middleware/authorizeMiddleware");

const ROLES=require("../constants/roles");

router.get(

"/",

authenticate,

authorize(ROLES.EMPLOYER),

controller.get

);

router.put(

"/",

authenticate,

authorize(ROLES.EMPLOYER),

controller.save

);

router.get(

    "/:id",

    authenticate,

    authorize(

        ROLES.ADMIN

    ),

    controller.getById

);

module.exports=router;