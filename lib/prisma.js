import { PrismaClient } from '../generated/prisma/client.ts';         //importiamo PrismaClient dalla libreria
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });                                    //istanza

export default prisma;                                               //export dell'istanza