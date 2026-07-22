const service = require("../services/companyService");

const Response = require("../utils/response");

class CompanyController {

    async get(req, res) {

        try {

            const company = await service.getCompany(
                req.user.id
            );

            return Response.success(
                res,
                "Loaded.",
                company
            );

        } catch (error) {

            return Response.error(
                res,
                error.message
            );

        }

    }


    async save(req, res) {

        try {

            const company = await service.save(

                req.user.id,

                req.body

            );

            return Response.success(

                res,

                "Saved.",

                company

            );

        } catch (error) {

            return Response.error(

                res,

                error.message

            );

        }

    }


    async getById(req, res) {

        try {

            const company = await service.getById(

                Number(req.params.id)

            );

            return Response.success(

                res,

                "Company loaded.",

                company

            );

        } catch (error) {

            return Response.error(

                res,

                error.message

            );

        }

    }

}


module.exports = new CompanyController();