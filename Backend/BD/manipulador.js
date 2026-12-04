//Imports
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

//Configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminho_dados = path.join(__dirname, "tabela_leads.json");
const caminho_dados_manutencao = path.join(__dirname, "..", "BD")

//Lógica
//Listar todos
export async function listar_todos() {
    const conteudo = await fs.readFile(caminho_dados, 'utf-8');
    return JSON.parse(conteudo);
};

//Salvar todos
export async function salvar_todos(cadastros) {
    await fs.writeFile(caminho_dados, JSON.stringify(cadastros, null, 2), 'utf-8');
};

//Manipular o leads
export async function manipulador_leads(dados) {
    const leads = await listar_todos();
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email
    };
    leads.push(lead);
    await salvar_todos(leads);
    return lead;
};

//Manipular as manutenções
export async function manipuladorConvite(dados) {
    const conteudo = await fs.readFile(caminho_dados, 'utf-8');
    const convites = JSON.parse(conteudo);
    const convite = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        data: dados.data,
        nome_evento: dados.nome_evento,
        horario_evento: dados.horario,
        local_evento: dados.local,
        cidade_evento: dados.cidade,
        rua_evento: dados.rua,
        bairro_evento: dados.bairro,
        cep_evento: dados.cep,
        est_publico: dados.est_publico,
        duracao_evento: dados.duracao,
        ambiente: dados.ambiente
    };

    convites.push(convite);
    await fs.writeFile(caminho_dados, JSON.stringify(convites, null, 2), 'utf-8');
    return convite;
};

//funções auxiliares