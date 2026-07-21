const candidateRepository = require("../repositories/candidateRepository");

class CandidateService {

    async saveProfile(userId, profileData) {

        const candidate = await candidateRepository.findByUserId(userId);

        if (!candidate) {

            return await candidateRepository.create({
                userId,
                ...profileData
            });

        }

        return await candidateRepository.update(
            userId,
            profileData
        );

    }

    async getProfile(userId) {

        return await candidateRepository.findByUserId(userId);

    }

    async deleteProfile(userId) {

        return await candidateRepository.delete(userId);

    }

// Relacionado a busca de candidatos

    async listCandidates(filters){

    return await candidateRepository.findAll(filters);

}

async getCandidate(id){

    return candidateRepository.findById(id);

}

}

module.exports = new CandidateService();