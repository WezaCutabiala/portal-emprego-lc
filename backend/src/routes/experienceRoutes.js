const express=require("express");

const router=express.Router();

const controller=require("../controllers/experienceController");

const authenticate=require("../middleware/authMiddleware");

const authorize=require("../middleware/authorizeMiddleware");

const ROLES=require("../constants/roles");

router.get("/",authenticate,authorize(ROLES.CANDIDATE),controller.getAll);

router.post("/",authenticate,authorize(ROLES.CANDIDATE),controller.create);

router.put("/:id",authenticate,authorize(ROLES.CANDIDATE),controller.update);

router.delete("/:id",authenticate,authorize(ROLES.CANDIDATE),controller.delete);

module.exports=router;