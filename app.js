import express from 'express';
import router from './routers/bookRouter.js';
import errorHandler from './middlewares/errorHandler.js';
import notFound from './middlewares/notFound.js';

const app = express();
const port = process.env.APP_PORT ?? 3000;
app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Server della mia pagina')
});

app.use('/books', router);

//gestione errori
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
    console.log('http://localhost: ' + port);
});