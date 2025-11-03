const ConsultaModel = require('../model/ConsultaModel');

const { isPast } = require('date-fns');
const ConsultaValida = async(req, resp, next) =>{
    const tipo = req.body.tipo;
    const paciente = req.body.paciente;
    const descricao = req.body.descricao;
    const data = req.body.data;
    if(!tipo)
        return resp.status(400).json({ erro: 'Tipo da consulta é obrigatório'});
    else if(!paciente)
        return resp.status(400).json({ erro: 'Nome do paciente é obrigatório'});
    else if(!descricao)
        return resp.status(400).json({ erro: 'Descrição da consulta é obrigatório'});
    else if(!data)
        return resp.status(400).json({ erro: 'Data da consulta é obrigatório'});
    else if(isPast(new Date(data)))
        return resp.status(400).json({ erro: 'Data da consulta não pode ser no passado'});
    else
        next();
}
module.exports = ConsultaValida;
