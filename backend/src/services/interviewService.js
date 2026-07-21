const repository=require("../repositories/interviewRepository");

class InterviewService{

async schedule(userId,data){

    return repository.create({

        candidateId:data.candidateId,

        employerId:userId,

        companyId:data.companyId || null,

        interviewDate:data.interviewDate,

        message:data.message

    });

}
candidate(id){

return repository.findCandidate(id);

}

employer(id){

return repository.findEmployer(id);

}

update(id,data){

return repository.update(id,data);

}

}

module.exports=new InterviewService();