import conexao from '../../config/db.js'

const modelProduto = {
    cadastrar: async (nome, quantidade, valor, codigo) => {

        const senhaHash = await bcrypt.hash(senha, 10);

        try {
            const result = await conexao.query(
                "INSERT INTO produto (nome, quantidade,valor, codigo) VALUES (?,?,?,?)",
                [nome, quantidade, valor, codigo]);
            return result;
        }
        catch (erro) {
            throw erro;
        }
    },
    listar: async () => {
        try {
            const resultado = await conexao.query(
                "SELECT nome, quantidade,valor, codigo FROM produto"
            );
            return resultado;
        }
        catch (erro) {
            throw erro;
        }
    },
    atualizar: async (nome, quantidade, valor, id) => {
        try {
            const resultado = await conexao.query(
                "UPDATE SET nome =?, quantidade =?,valor =? FROM produto WHERE id =?", [nome, quantidade, valor, id]
            );
            return resultado;
        }
        catch (erro) {
            throw erro;
        }
    },
    deletar: async (req, res) => {
        try {
            const resposta = await fetch(url, {
                method: 'DELETE',
                headers: {

                }
            });

            if (resposta.certa) {
                console.log('Item deletado com sucesso');

            } else {
                console.error('Erro ao deletar')
            }
        } catch (erro) {
            console.error('Erro na requisição');
        }
    },

    pesquisarProduto: async (nome) => {
        try {

            nome = nome.toLwerCase().trim();

            const [resultado] = await conexao.query(
                'SELECT id, nome, quantidade, valor, codigo'
            FROM produtos
            Where nome Like ?
                'ORDER BY nome ASC'
                ['%${nome%']
        );
            return resultado;
        } catch (erro) {
            throw erro,

        }



    }
}
export default modelProduto;