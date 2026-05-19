import conexao from '../../config/db.js';
//import da biblioteca bcrypt para senha
import bcrypt from 'bcrypt';

const usuarioModel = {
    cadastrar: async (nome, idade, cidade, estado, bairro, pais, email, senha, regra) => {

        const senhaHash = await bcrypt.hash(senha, 10);

        try {
            const result = await conexao.query(
                "INSERT INTO usuarios (nome, idade, cidade, estado, bairro,pais, email, senha, regra) VALUES (?,?,?,?,?,?,?,?,?)",
                [nome, idade, cidade, estado, bairro, pais, email, senhaHash, regra]);
            return result;
        }
        catch (erro) {
            throw erro;
        }
    },

    validarLogin: async (email, senha) => {
        try {
            const [consulta] = await usuarioModel.buscarEmail(email);

            const combinacao = await bcrypt.compare(senha, consulta.senha);

            if (combinacao) {
                return consulta;
            }
            else {
                return null;
            }
        }
        catch (erro) {
            throw erro;
        }
    },

    buscarEmail: async (email) => {
        try {
            const resultado = await conexao.query("SELECT nome, idade, cidade, estado, bairro,pais, email, senha, regra FROM usuarios WHERE email = ?", [email]);
            return resultado;
        }
        catch (erro) {
            throw erro;
        }
    },

    Colaborador: async (Colaborador) => {
        create: (dados, callback) => {
            const query = "INSERT INTO colaborador (id_usuario, nome, idade, cidade, estado, bairro, nf) VALUES (?, ?, ?, ?, ?, ?, ?)";
            const params = [dados.id_usuario, dados.nome, dados.idade, dados.cidade, dados.estado, dados.bairro, dados.nf];
            db.query(query, params, callback);
        }
    },

}

export default usuarioModel;