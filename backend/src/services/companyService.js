const repository=require("../repositories/companyRepository");

class CompanyService{

    async getCompany(userId){

        return repository.findByUserId(userId);

    }

    async save(userId,data){

        console.log("USER ID:", userId);

    console.log("COMPANY DATA:", data);

        const company=await repository.findByUserId(userId);

        if(company){

            return repository.update(company.id,data);

        }

        return repository.create({

            userId,

            ...data

        });

    }


    async getById(id) {

    return repository.findById(id);

}

}

module.exports=new CompanyService();