import modelProduto from '../model/modelProduto.js'

const controllerProduto = {
    
    cadastrar: async (req, res) => {
        const { nome, quantidade, valor, codigo } = req.body

        try {
            const [cadastro] = await modelProduto.cadastrar(nome, quantidade, valor, codigo)
            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" })
            }
            else {
                return res.status(500).json({ msg: "Falha ao cadastrar" })
            }
        } catch (erro) {
            console.log(erro);
            if (erro.errno === 1062) {
                return res.status(409).json({ msg: "Valores duplicados" })
            }
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" })
        }
    },
    listar: async(req,res)=> {
        try{
            const [consulta] = await modelProduto.listar();

            return res.status(200).json(consulta);
        }
        catch(erro){
            return res.status(500).json({msg:"Erro no servidor" });
        }
    },
    atualizar: async (req, res) => {
    try {
        const { nome, quantidade, valor } = req.body;
        const {id} = req.params;

        const [atualizar] = await modelProduto.atualizar(nome,quantidade,valor,id);

        if(atualizar.affectedRows > 0){
            res.json({ message: "Produto atualizado com sucesso!" });
        }   
        else{
            res.status(404).json({msg:"FALHA AO ATUALIZAR"});
        }
        
        
    } catch (error) {
        res.status(500).json({ error: "Erro ao atualizar produto" });
    }
},
deletar: async (req, res) => {
    try {
        await Produto.destroy({ where: { id: req.params.id } });
        res.json({ message: "Produto removido com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao deletar produto" });
    }
},

pesquisarProduto: async (req, query) => {
    try{
        const { nome } = req.query;

        if(!nome){
            return res.status(400).json({
                mensagem:'informe um nome'
            });
        }
        const produto = await modelProduto.pesquisarproduto(nome);

        res.status(200).json(produtos);

    }
    catch (erro){
        res.status(500).json({mensagem: 'Erro ao pesquisar produtos' });
    }
}
}

export default controllerProduto;

