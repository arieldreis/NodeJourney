import { Router } from 'express';
import { connect as db } from '../../bin/conexao.js'
const router = Router();

router.get('/', async(req, res, next) => {
    try{
        const [ rows ] = await db.query(
            'SELECT * FROM ALUNOS'
        );
        res.status(200).json(rows);
    } catch(error) {
        console.error("Erro:", error);
        res.status(500).send({
        title: "Erro interno no servidor!",
        version: "5.3.0"
    });
    }
});

export default router;
