const express = require("express");

const router = express.Router();

const userRoutes = require("./userRoutes");
const authRoutes = require("./authRoutes");
const candidateRoutes = require("../routes/candidate/candidateRoutes");
const educationRoutes = require("./educationRoutes");
const experienceRoutes = require("./experienceRoutes");
const companyRoutes=require("./companyRoutes");
const adminRoutes = require("./adminRoutes");




router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/candidates", candidateRoutes);
router.use("/educations", educationRoutes);
router.use("/experiences", experienceRoutes);
router.use("/company", companyRoutes);
router.use("/interviews", require("./interviewRoutes"));
router.use("/admin", adminRoutes);


module.exports = router;