const educationRepository = require("../repositories/educationRepository");
const candidateRepository = require("../repositories/candidateRepository");

class EducationService {

    async getEducations(userId) {

        const candidate = await candidateRepository.findByUserId(userId);

        if (!candidate) {
            throw new Error("Candidate profile not found.");
        }

        return await educationRepository.findAllByCandidateId(candidate.id);

    }

    async createEducation(userId, data) {

        const candidate = await candidateRepository.findByUserId(userId);

        if (!candidate) {
            throw new Error("Candidate profile not found.");
        }

        return await educationRepository.create({

            candidateId: candidate.id,

            ...data

        });

    }

    async updateEducation(id, data) {

        return await educationRepository.update(id, data);

    }

    async deleteEducation(id) {

        return await educationRepository.delete(id);

    }

}

module.exports = new EducationService();