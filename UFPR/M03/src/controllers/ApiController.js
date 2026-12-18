export const createClient = (req, res, next) => {
    res.status(200).send({
        status: "Requisição POST recebida com sucesso."
    });
};

export const updateClient = (req, res, next) => {
    let id = req.params.id;
    console.log(id);
    res.status(201).send({
        status: "Requisição PUT recebida com sucesso."
    });
};

export const deleteClient = (req, res, next) => {
    let id = req.params.id;
    console.log(id);
    res.status(200).send({
        status: "Requisição DELETE recebida com sucesso."
    });
};