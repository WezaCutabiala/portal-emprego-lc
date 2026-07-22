const repository =
    require("../repositories/adminRepository");


class AdminService {


    async getCandidateByUserId(userId) {

    return repository.getCandidateByUserId(userId);

}

async getCompanyByUserId(userId) {

    return repository.getCompanyByUserId(userId);

}


    async searchUsers(search) {

        return repository.searchUsers(search);

    }


    async updateStatus(id, status) {

        return repository.updateStatus(

            id,

            status

        );

    }



    async deleteUser(id) {

        return repository.deleteUser(id);

    }


}


module.exports =
    new AdminService();