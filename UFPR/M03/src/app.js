import express from 'express';
// Rotas
import index from './routes/index.js';
import ApiRoutes from './routes/ApiRoutes.js.js';

const app = express();
const router = express.Router();

app.use('/', index);
app.use('/rotas', ApiRoutes);

export default app;