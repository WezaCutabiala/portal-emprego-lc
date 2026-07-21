const prisma=require("../config/prisma");

class InterviewRepository{

create(data){

return prisma.interview.create({

data

});

}

findCandidate(candidateId){

return prisma.interview.findMany({

where:{
    candidate:{
        userId:candidateId
    }
},

include:{

company:true

},

orderBy:{

interviewDate:"desc"

}

});

}

findEmployer(employerId){

return prisma.interview.findMany({

where:{employerId},

include:{

candidate:{

include:{

user:true

}

}

}

});

}

update(id,data){

return prisma.interview.update({

where:{id},

data

});

}

}

module.exports=new InterviewRepository();