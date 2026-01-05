import { prisma } from "./lib/prisma";

const writes=async()=>{
// nested write
const write = await prisma.users.create({
    data:{
        name:"nehal",
        profile:{
            create:{
                bio:"i love coding"
            }
        }
    }
})
console.log("user created:",write)
}

// writes()

const reads=async()=>{
    const read = await prisma.users.findMany({
        include:{
            profile:true
        }
    })
    console.log("user reading:",read)
}
reads()