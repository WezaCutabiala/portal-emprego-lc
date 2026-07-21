const prisma = require("../config/prisma");

class CandidateRepository {

    async findByUserId(userId) {

        return await prisma.candidate.findUnique({
            where: {
                userId
            },
             include: {
            user: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true,
                    role: true
                }
            }
        }
        
        });

    }

    async create(data) {

        return await prisma.candidate.create({
            data
        });

    }

    async update(userId, data) {

        return await prisma.candidate.update({

            where: {
                userId
            },

            data

        });

    }

    async delete(userId) {

        return await prisma.candidate.delete({

            where: {
                userId
            }

        });

    }
// Pesquisa de candidatos (MVP)
async findAll(filters = {}) {
    console.log(filters);

    const where = {};

    if (filters.province) {

        where.province = {

            contains: filters.province,
            

        };

    }

    if (filters.municipality) {

        where.municipality = {

            contains: filters.municipality,
            

        };

    }

    if (filters.phone) {

        where.phone = {

            contains: filters.phone,
            

        };

    }

    if (filters.gender) {

        where.gender = filters.gender;

    }

    if (filters.availability !== undefined) {

        where.availability = filters.availability;

    }

    // Pesquisa na tabela User

    if (filters.name || filters.email) {

        where.user = {};

        if (filters.name) {

            where.user.OR = [

                {

                    firstName: {

                        contains: filters.name,
                        

                    }

                },

                {

                    lastName: {

                        contains: filters.name,
                        

                    }

                }

            ];

        }

        if (filters.email) {

            where.user.email = {

                contains: filters.email,
                

            };

        }

    }

    // Pesquisa na tabela Education

    if (filters.course || filters.institution) {

        where.educations = {

            some: {}

        };

        if (filters.course) {

            where.educations.some.course = {

                contains: filters.course,
                

            };

        }

        if (filters.institution) {

            where.educations.some.institution = {

                contains: filters.institution,
                

            };

        }

    }
console.log(where);
    return prisma.candidate.findMany({

        where,

        include: {

            user: {

                select: {

                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true

                }

            },

            educations: true,

            experiences: true

        }

    });

}

async findById(id){

    return prisma.candidate.findUnique({

        where:{id},

        include:{

            user:true,

            educations:true,

            experiences:true

        }

    });

}
}

module.exports = new CandidateRepository();