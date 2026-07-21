const repository=require("../repositories/experienceRepository");
const candidateRepository=require("../repositories/candidateRepository");

class ExperienceService{

async getAll(userId) {

    const candidate =
        await candidateRepository.findByUserId(userId);

    if (!candidate) {

        throw new Error("Candidate profile not found.");

    }

    return repository.findAllByCandidateId(candidate.id);

}
async create(userId, data) {

    const candidate =
        await candidateRepository.findByUserId(userId);

    if (!candidate) {

        throw new Error("Candidate profile not found.");

    }

    return repository.create({

        candidateId: candidate.id,

        ...data

    });

}
    async update(id,data){

        return repository.update(id,data);

    }

    async delete(id){

        return repository.delete(id);

    }

}

module.exports=new ExperienceService();