const prisma=require("../config/prisma");

class CompanyRepository{

    async findByUserId(userId){

        return prisma.company.findUnique({

            where:{userId}

        });

    }

    async create(data){

        return prisma.company.create({

            data

        });

    }

    async update(id,data){

        return prisma.company.update({

            where:{id},

            data

        });

    }

}

module.exports=new CompanyRepository();