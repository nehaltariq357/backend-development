import { prisma } from "../week-2/lib/prisma";

async function main() {

  // C — Create (sirf 1 dafa run karo warna duplicates banenge)
//   await prisma.users.createMany({
//     data: [
//       { name: "sara", email: "acba@gmail.com" },
//       { name: "ali", email: "acbe@gmail.com" },
//       { name: "ahmed", email: "acdb@gmail.com" },
//       { name: "haris", email: "aaacdb@gmail.com" },
//     ],
//     skipDuplicates: true,
//   });

//   // U — Update
//   const updatedUser = await prisma.users.update({
//     where: { id: 2 },
//     data: { name: "kashif" },
//   });
//   console.log("Updated user:", updatedUser);

//D 
// const deluser= await prisma.users.delete({
//     where:{id:3}
// })
// console.log("user deleted:",deluser)
  // R — Read AFTER update ✅
//   const users = await prisma.users.findMany({
//     where:{
//         name:{
//             contains:"e"
//         }
//     }
//   });
//   console.log("All users:", users);


///-----------pagination
const  page= 1
const limit = 5

const users = await prisma.users.findMany({
    skip:(page-1)*limit, // eg, i want to skip some numbers like 5,10
    take:limit,
    orderBy:{
        id:"desc"
    }
})
  console.log("Page:", page);
  console.log("Users:", users);
}



main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
