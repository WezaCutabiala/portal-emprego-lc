const prisma = require("../config/prisma");

class AdminRepository {

async searchUsers(search = "") {
    console.log("SEARCH:", search);

    // 1. Procura todos os utilizadores que correspondem à pesquisa
    const rawUsers = await prisma.user.findMany({
        where: {
            OR: [
                { firstName: { contains: search } },
                { lastName: { contains: search } },
                { email: { contains: search } }
            ],
            role: {
                in: ["CANDIDATE", "EMPLOYER"]
            }
        },
        include: {
            candidate: {
                include: {
                    educations: true,
                    experiences: true
                }
            },
            company: true
        },
        orderBy: {
            firstName: "asc"
        }
    });

    // 2. Filtra e molda a lista apenas para os CANDIDATOS
    const candidates = rawUsers
        .filter(user => user.role === "CANDIDATE")
        .map(user => ({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            status: user.status,
            role: user.role
            // Opcional: se o frontend precisar do ID do candidato em vez do id do user:
            // candidateId: user.candidate?.id 
        }));

    // 3. Filtra e molda a lista apenas para as EMPRESAS
    const companies = rawUsers
        .filter(user => user.role === "EMPLOYER")
        .map(user => ({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            status: user.status,
            role: user.role
        }));

    // 4. Devolve o formato exato esperado pelo frontend: result.data.candidates e result.data.companies
    return {
        candidates,
        companies
    };
}

    async updateStatus(id, status) {

        return await prisma.user.update({

            where: {
                id: Number(id)
            },

            data: {
                status
            }

        });

    }

async getCandidateByUserId(userId) {

    return await prisma.candidate.findUnique({

        where: {

            userId: Number(userId)

        },

        include: {

            user: {

                select: {

                    firstName: true,

                    lastName: true,

                    email: true,

                    status: true

                }

            },

            educations: true,

            experiences: true

        }

    });

}

async getCompanyByUserId(userId) {

    return await prisma.company.findUnique({

        where: {

            userId: Number(userId)

        },

        include: {

            user: {

                select: {

                    firstName: true,

                    lastName: true,

                    email: true,

                    status: true

                }

            }

        }

    });

}


}

module.exports = new AdminRepository();