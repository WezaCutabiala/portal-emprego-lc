const candidateService = require("../services/candidateService");
const Response = require("../utils/response");

class CandidateController {

    async getProfile(req, res) {

        try {

            const profile = await candidateService.getProfile(req.user.id);

            return Response.success(
                res,
                "Profile loaded successfully.",
                profile
            );

        } catch (error) {

            return Response.error(
                res,
                error.message
            );

        }

    }

    async saveProfile(req, res) {

        try {

            const profile = await candidateService.saveProfile(
                req.user.id,
                req.body
            );

            return Response.success(
                res,
                "Profile saved successfully.",
                profile
            );

        } catch (error) {

            return Response.error(
                res,
                error.message
            );

        }

    }

    async deleteProfile(req, res) {

        try {

            await candidateService.deleteProfile(req.user.id);

            return Response.success(
                res,
                "Profile deleted successfully."
            );

        } catch (error) {

            return Response.error(
                res,
                error.message
            );

        }

    }

async list(req,res){

    try{

const filters = {

    name: req.query.name,

    email: req.query.email,

    phone: req.query.phone,

    province: req.query.province,

    municipality: req.query.municipality,

    gender: req.query.gender,

    course: req.query.course,

    institution: req.query.institution,

    availability:

        req.query.availability === "true"
            ? true
            : req.query.availability === "false"
            ? false
            : undefined

};
console.log(filters);
console.log(req.query);
        const candidates=

            await candidateService.listCandidates(filters);

        return Response.success(

            res,

            "Candidates loaded.",

            candidates

        );

    }

catch(error){

    console.log(error);

    return Response.error(
        res,
        error.message
    );

}
}


async get(req,res){

    try{

        const candidate=

        await candidateService.getCandidate(

            Number(req.params.id)

        );

        return Response.success(

            res,

            "Candidate loaded.",

            candidate

        );

    }

    catch(error){

        return Response.error(

            res,

            error.message

        );

    }

}

}

module.exports = new CandidateController();