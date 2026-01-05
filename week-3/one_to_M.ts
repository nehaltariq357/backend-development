import {prisma} from "./lib/prisma"

const main=async()=>{
    const writes = await prisma.users1.create({
        data:{
            name:"ali 1 to m",
            posts1:{
                create:[
                    {
                    bio:"my first post"
                },
                {bio:"my second post"}
                ]
            }
            
            
        }
    })
    console.log("user created:",writes)
}

// main()


const main1=async()=>{
const reads = await prisma.users1.findMany({
    include:{
        posts1:true
    }
})
console.log("reading user:",reads)
}
main1()