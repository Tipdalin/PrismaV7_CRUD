import { PrismaClient } from "../src/app/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({adapter})
const userData = [
    {
        name : "Park Chaeyoung",
        email : "rosie@gmaill.com"
    },
    {
        name : "Kim Jennie",
        email : "jennie@gmaill.com"
    },
    {
        name : "Kim Jisoo",
        email : "jisoo@gmaill.com"
    },
];
async function addUser() {
    for(const u of userData){
        await prisma.user.create({data : u});
    }
}
addUser();