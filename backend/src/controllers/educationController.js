const educationService = require("../services/educationService");
const Response = require("../utils/response");

class EducationController {

    async getAll(req, res) {

        try {

            const educations = await educationService.getEducations(req.user.id);

            return Response.success(
                res,
                "Educations loaded successfully.",
                educations
            );

        } catch (error) {

            return Response.error(res, error.message);

        }

    }

    async create(req, res) {

        try {

            const education = await educationService.createEducation(
                req.user.id,
                req.body
            );

            return Response.success(
                res,
                "Education created successfully.",
                education
            );

        } catch (error) {

            return Response.error(res, error.message);

        }

    }

    async update(req, res) {

        try {

            const education = await educationService.updateEducation(
                Number(req.params.id),
                req.body
            );

            return Response.success(
                res,
                "Education updated successfully.",
                education
            );

        } catch (error) {

            return Response.error(res, error.message);

        }

    }

    async delete(req, res) {

        try {

            await educationService.deleteEducation(
                Number(req.params.id)
            );

            return Response.success(
                res,
                "Education removed successfully."
            );

        } catch (error) {

            return Response.error(res, error.message);

        }

    }

    async create(req, res) {

    try {

        console.log("USER ID:", req.user.id);
        console.log("BODY:", req.body);

        const education = await educationService.createEducation(
            req.user.id,
            req.body
        );

        return Response.success(
            res,
            "Education created successfully.",
            education
        );

    } catch (error) {

        console.error("ERRO AO CRIAR FORMAÇÃO:", error);

        return Response.error(res, error.message);

    }

}

}

module.exports = new EducationController();