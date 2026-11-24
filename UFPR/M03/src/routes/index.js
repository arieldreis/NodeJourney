import express from 'express';
const router = express.Router();

router.get('/', (req, res, next) => {
    res.status(200).send({
        title: "Node Express API",
        version: "5.3.0"
    });
});

export default router;
