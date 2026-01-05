import {prisma} from "./lib/prisma"

const main=async()=>{
const writes = await prisma.student.create({
    data:{
        name:"ali m-m",
        courses:{
            create:[
                {name:"eng"},
                {name:"sci"}
            ]
        }
    }
})
console.log("student created:",writes)
}
// main()

const main1 =async ()=>{
    const reads = await prisma.student.findMany({
        include:{
            courses:true
        }
    })
    console.log("reading students:",reads)
}


main1()