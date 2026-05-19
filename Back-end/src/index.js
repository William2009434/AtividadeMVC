import express from 'express';
import conexao from '../config/db.js';
import routers from './rotas/routers.js';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import YAML from 'ymaljs';



const app = express();

app.use(express.json());
app.use(cors());
app.use(routers);

conexao.query("select 1")
.then(()=>{
    console.log("sucesso")
    app.listen(3001, ()=>{
        console.log("servidor rodando na url:http://localhost:3001")
    });
})
.catch(erro => console.log("Falha na conexão\n" + erro))