import React from "react"
import * as Styl from './styles'
import iconePadrao from '../../assets/padrao.png'

function ConsultaCartao() {
  return (
    <Styl.Container>
        <Styl.TopoCartao>
          <img src={iconePadrao} alt="Icone consulta padrão"/>
          <h1>Nome Paciente</h1>
        </Styl.TopoCartao>
        <Styl.BotaoCartao>
          <strong>11/11/2025</strong>
          <span>12:06</span>
        </Styl.BotaoCartao>
    </Styl.Container>
  );
}

export default ConsultaCartao;
