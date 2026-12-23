{/* Libraries */}
import express from 'express'; 
import bodyParser from 'body-parser'; // A lib do body-parser está presente no express.

// Rotas
import index from './routes/index.js';
import ApiRoutes from './routes/ApiRoutes.js';
import produtosRouter from './routes/produtos_routes.js'


const app = express();
const router = express.Router();

app.use(bodyParser.json()); // Servidor entender código JSON.
app.use(bodyParser.urlencoded({ extended: true })); // Receber os dados de formulários 

app.use('/', index);
app.use('/rotas', ApiRoutes);
app.use('/produtos', produtosRouter);

export default app;