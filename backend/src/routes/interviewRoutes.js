const express=require("express");

const router=express.Router();

const controller=require("../controllers/interviewController");

const authenticate=require("../middleware/authMiddleware");

const authorize=require("../middleware/authorizeMiddleware");

const ROLES=require("../constants/roles");

router.post(

"/",

authenticate,

authorize(ROLES.EMPLOYER),

controller.schedule

);

router.get(

"/candidate",

authenticate,

authorize(ROLES.CANDIDATE),

controller.candidate

);

router.get(

"/employer",

authenticate,

authorize(ROLES.EMPLOYER),

controller.employer

);

router.put(

"/:id",

authenticate,

controller.update

);

module.exports=router;