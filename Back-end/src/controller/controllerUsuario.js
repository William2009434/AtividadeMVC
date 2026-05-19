import modelUsuario from '../model/modelUsuario.js';

const controllerUsuario = {
    cadastrar: async (req, res) => {
        //desestruturar o objeto json 
        const { nome, idade, cidade, estado, bairro, pais, email, senha, regra } = req.body;

        try {
            const [cadastro] = await modelUsuario.cadastrar(nome, idade, cidade, estado, bairro, pais, email, senha, regra);

            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao cadastrar" });
            }
        }
        catch (erro) {
            if (erro.errno === 1062) {
                return res.status(409).json({ msg: "Valores duplicados" })
            }
            console.log(erro)
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    login: async (req, res) => {
        const { email, senha } = req.body;
        try {
            const validar = await modelUsuario.validarLogin(email, senha);

            if (!validar) {
                return res.status(401).json({ msg: "Falha ao realizar o login" });
            }
            else {
                return res.status(200).json({ msg: "Login realizado com sucesso" });
            }
        }
        catch (erro) {
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    cadastrar: async (req, res) => {
        const { nome, idade, cidade, estado, bairro, pais } = req.body;

        const cadastrar  = "INSERT INTO usuario (nome, idade, cidade, estado, bairro, pais) VALUES (?, ?, ?, ?, ?, ?)";
        const values = [nome, idade, cidade, estado, bairro, pais];

        {
            if (validar) {
                return res.status(500).send({msg:"Erro ao inserir no banco "});
            }
         
             else {
                return res.status(200).json({ msg: "Cadastro realizado com sucesso" });
        }
    }

},

cadastrar: async = (req, res) => {
    const dados = req.body;
    
    Colaborador.create(dados, (err, result) => {
        if (err) {
            return res.status(500).json({ msgerror: "Erro ao cadastrar no banco." });
        }
        res.status(201).json({ msg: "Colaborador cadastrado com sucesso!" });
    });
},


}

export default controllerUsuario;