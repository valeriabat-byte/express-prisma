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
        ],
        skipDuplicates: true,
    });
    const fantasy = await prisma.category.findUnique({ where: { name: 'Fantasy' } });
    const horror = await prisma.category.findUnique({ where: { name: 'Horror' } });
    const romance = await prisma.category.findUnique({ where: { name: 'Romance' } });

    await prisma.book.createMany({
        data: [
            {
                title: 'Il Signore degli Anelli',
                description: 'Un viaggio epico nella Terra di Mezzo',
                author: 'J.R.R. Tolkien',
                price: 19.99,
                categoryId: fantasy.id,
            },
            {
                title: 'Shining',
                description: 'Un inverno isolato all Overlook Hotel',
                author: 'Stephen King',
                price: 14.5,
                categoryId: horror.id,
            },
        ],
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
