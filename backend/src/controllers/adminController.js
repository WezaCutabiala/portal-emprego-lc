const service = require("../services/adminService");

const Response = require("../utils/response");

class AdminController{

async dashboard(req,res){

    const data = await service.dashboard();

    return Response.success(

        res,

        "Loaded.",

        data

    );

}

async deleteCandidate(req,res){

    await service.deleteCandidate(

        req.params.id

    );

    return Response.success(

        res,

        "Candidate removed."

    );

}

async deleteEmployer(req,res){

    await service.deleteEmployer(

        req.params.id

    );

    return Response.success(

        res,

        "Employer removed."

    );

}

}

module.exports = new AdminController();