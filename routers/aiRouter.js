import express from 'express';
import prisma from '../lib/prisma.js';

const router = express.Router();

//INDEX
router.get('/', async (req, res, next) => {
    try {
        const books = await prisma.book.findMany();         //ci restituisce tutti i libri
        res.json(books);
    } catch (err) {                                         //intercetta eventuali errori
        next(err);                                          //passa l'errore al middleware
    }
});

//SHOW
router.get('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);                 //trasforma da stringa a numero
        const book = await prisma.book.findUnique({ where: { id: id } });

        if (!book) {
            /*return res.status(404).json({
                error: 'Not Found',
                message: 'Book not found',
            });*/
            return next();
        }
        res.json(book);
    } catch (err) {
        next(err);
    }
});

//STORE/POST
router.post('/', async (req, res, next) => {
    try {
        const newBook = await prisma.book.create({
            data: req.body
        });
        res.status(201).json(newBook);
    } catch (err) {
        next(err);
    }
});

//UPDATE/PUT
router.put('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const updatedBook = await prisma.book.update({
            where: { id: id },
            data: req.body,
        });
        res.json(updatedBook);
    } catch (err) {
        next(err);
    }
});

//DELETE/DESTROY
router.delete('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        await prisma.book.delete({
            where: { id: id },
        });
        res.status(204).send();                         //l'eliminazione è riuscita, non restotuisce contenuto
    } catch (err) {
        next(err);
    }
});

export default router;