const service = require("../services/adminService");

const Response = require("../utils/response");

class AdminController {

    async dashboard(req, res) {

        try {

            const data = await service.dashboard();

            return Response.success(
                res,
                "Loaded.",
                data
            );

        } catch (error) {

            console.error("ERRO DASHBOARD ADMIN:", error);

            return Response.error(
                res,
                error.message
            );

        }

    }


    async getUsers(req, res) {

        try {

            console.log("QUERY:", req.query);

            const search =
                req.query.search || "";

            const users =
                await service.searchUsers(search);

            return Response.success(

                res,

                "Users loaded.",

                users

            );

        } catch (error) {

            console.error(
                "ERRO AO PESQUISAR UTILIZADORES:",
                error
            );

            return Response.error(

                res,

                error.message

            );

        }

    }

    async getCandidate(req, res) {

    const candidate =
        await service.getCandidateByUserId(
            req.params.id
        );

    return Response.success(

        res,

        "Candidate loaded.",

        candidate

    );

}

async getCompany(req, res) {

    const company =
        await service.getCompanyByUserId(
            req.params.id
        );

    return Response.success(

        res,

        "Company loaded.",

        company

    );

}


    async updateStatus(req, res) {

        try {

            const id =
                Number(req.params.id);

            const { status } =
                req.body;

            const user =
                await service.updateStatus(

                    id,

                    status

                );

            return Response.success(

                res,

                "Status updated.",

                user

            );

        } catch (error) {

            console.error(
                "ERRO AO ALTERAR STATUS:",
                error
            );

            return Response.error(

                res,

                error.message

            );

        }

    }


    async deleteCandidate(req, res) {

        try {

            await service.deleteCandidate(
                req.params.id
            );

            return Response.success(

                res,

                "Candidate removed."

            );

        } catch (error) {

            return Response.error(

                res,

                error.message

            );

        }

    }


    async deleteEmployer(req, res) {

        try {

            await service.deleteEmployer(
                req.params.id
            );

            return Response.success(

                res,

                "Employer removed."

            );

        } catch (error) {

            return Response.error(

                res,

                error.message

            );

        }

    }

}

module.exports =
    new AdminController();