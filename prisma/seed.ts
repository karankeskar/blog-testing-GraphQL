import {PrismaClient} from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import "dotenv/config"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })


async function main(){
    const alice = await prisma.author.create({
        data:{
            name:"Alice Johnson",
            email:"alice@blog.com",
            posts:{
                create:[
                    {
                        title:"Getting Started with GraphQL",
                        body:"GraphQL is a query language for APIs that gives clients the power to ask for what they need",
                        published:true,
                    },
                ],
            },
        },
    });
    console.log(`Seeded authors:${alice.name}`)
}

main().catch(console.error).finally(()=>prisma.$disconnect());