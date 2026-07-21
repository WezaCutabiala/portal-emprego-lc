const repository = require("../repositories/adminRepository");

class AdminService{

async dashboard(){

    return{

        candidates:

        await repository.countCandidates(),

        companies:

        await repository.countCompanies(),

        interviews:

        await repository.countInterviews(),

        candidateList:

        await repository.listCandidates(),

        employerList:

        await repository.listEmployers()

    };

}

deleteCandidate(id){

    return repository.deleteCandidate(id);

}

deleteEmployer(id){

    return repository.deleteEmployer(id);

}

}

module.exports = new AdminService();