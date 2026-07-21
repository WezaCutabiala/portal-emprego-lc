const prisma = require("../config/prisma");

class AdminRepository{

countCandidates(){

    return prisma.candidate.count();

}

countCompanies(){

    return prisma.company.count();

}

countInterviews(){

    return prisma.interview.count();

}

listCandidates(){

    return prisma.candidate.findMany({

        include:{
            user:true
        }

    });

}

listEmployers(){

    return prisma.user.findMany({

        where:{
            role:"EMPLOYER"
        }

    });

}

deleteCandidate(id){

    return prisma.user.delete({

        where:{
            id:Number(id)
        }

    });

}

deleteEmployer(id){

    return prisma.user.delete({

        where:{
            id:Number(id)
        }

    });

}

}

module.exports = new AdminRepository();