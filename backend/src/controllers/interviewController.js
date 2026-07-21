const service=require("../services/interviewService");

const Response=require("../utils/response");

class InterviewController{

async schedule(req,res){

const interview = await service.schedule(

    req.user.id,

    req.body

);

return Response.success(

res,

"Interview scheduled.",

interview

);

}

async candidate(req,res){

    const data = await service.candidate(req.user.id);

    return Response.success(

        res,

        "Loaded.",

        data

    );

}
async employer(req,res){

const data=

await service.employer(req.user.id);

return Response.success(

res,

"Loaded.",

data

);

}

async update(req,res){

const interview=

await service.update(

Number(req.params.id),

req.body

);

return Response.success(

res,

"Updated.",

interview

);

}

}

module.exports=new InterviewController();