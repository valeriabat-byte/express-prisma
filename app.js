import express from 'express';
import router from './routers/aiRouter.js';

const app = express();
const port = process.env.APP_PORT ?? 3000;
app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Server della mia pagina')
});

app.use('/books', router);

app.listen(port, () => {
    console.log('http://localhost: ' + port);
});