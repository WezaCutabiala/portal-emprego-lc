const prisma = require("../config/prisma");

class EducationRepository {

    async findAllByCandidateId(candidateId) {

        return await prisma.education.findMany({

            where: {
                candidateId
            },

            orderBy: {
                startDate: "desc"
            }

        });

    }

    async create(data) {

        return await prisma.education.create({
            data
        });

    }

    async update(id, data) {

        return await prisma.education.update({

            where: {
                id
            },

            data

        });

    }

    async delete(id) {

        return await prisma.education.delete({

            where: {
                id
            }

        });

    }

}

module.exports = new EducationRepository();