import Produto from '../models/produtoModels.js';

//Busca todos os Produtos
export const findAll = (req, res) => {
    Produto.findAll((err, produto) => {
        console.log("Controller do produto.");
        if(err) res.send(err);
        console.log("Res:", produto);
        res.send(produto);
    })
};

// Busca o produto por ID
export const findById = () => {
    Produto.findById(req.params.id, (err, produto) => {
        if(err) res.send(err);
        res.json(produto);
    });
};

// Cria um novo produto
export const createProduct = (req, res) => {
    const new_product = new Produto(req.body);
    if(req.body.constructor === Object && Object.keys(req.body).length === 0){
        res.status(400).send({
            error: true,
            message: "Por favor, forneça os dados para todos os campos."
        })
    } else {
        // Revisar bloco
        Produto.createProduct(new_product, (err, produto) => {
            if(err) res.send(err);
            res.json({
                error: false,
                message: "Produto adicionado com sucesso",
                data: produto
            });
        }); 
    }
};

export const updateProduct = () => {};
