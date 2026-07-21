const service=require("../services/experienceService");

const Response=require("../utils/response");

class ExperienceController{

    async getAll(req,res){

        try{

            const data=await service.getAll(req.user.id);

            return Response.success(res,"Loaded.",data);

        }

        catch(error){

            return Response.error(res,error.message);

        }

    }

    async create(req,res){

        try{

            const data=await service.create(

                req.user.id,

                req.body

            );

            return Response.success(

                res,

                "Created.",

                data

            );

        }

        catch(error){

            return Response.error(res,error.message);

        }

    }

    async update(req,res){

        try{

            const data=await service.update(

                Number(req.params.id),

                req.body

            );

            return Response.success(

                res,

                "Updated.",

                data

            );

        }

        catch(error){

            return Response.error(res,error.message);

        }

    }

    async delete(req,res){

        try{

            await service.delete(

                Number(req.params.id)

            );

            return Response.success(

                res,

                "Deleted."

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

module.exports=new ExperienceController();