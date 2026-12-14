import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('Seeding started')

    //inserimento dati iniziali
    await prisma.category.createMany({              //inseriamo piu record contemporaneamente
        data: [                                     //i dati da inserire
            { name: 'Fantasy' },                    //il campo, con 3 opzioni diverse
            { name: 'Horror' },
            { name: 'Romance' },
        ]
    });
};
main()

    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
