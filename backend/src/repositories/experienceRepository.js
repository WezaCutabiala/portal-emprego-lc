const prisma=require("../config/prisma");

class ExperienceRepository{

    async findAllByCandidateId(candidateId){

        return prisma.experience.findMany({

            where:{candidateId},

            orderBy:{startDate:"desc"}

        });

    }

    async create(data){

        return prisma.experience.create({

            data

        });

    }

    async update(id,data){

        return prisma.experience.update({

            where:{id},

            data

        });

    }

    async delete(id){

        return prisma.experience.delete({

            where:{id}

        });

    }

}

module.exports=new ExperienceRepository();