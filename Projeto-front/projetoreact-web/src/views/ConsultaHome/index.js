import React, { useState }from "react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import * as Styl from './styles'
import FiltrarConsulta from "../../components/ConsultaFiltrar"
import ConsultaCartao from "../../components/ConsultaCartao"
import { useEffect } from "react"
import api from "../../services/api"

function Home() {

  const [filtroAtivo, atualizaFiltroAtivo] = useState('hoje');

  const [consulta, atualizaConsulta] = useState([])

  async function carregarConsulta(){
    const url = '/consulta/filtrar/'+filtroAtivo;
    await api.get(url).then(response=>{
      atualizaConsulta(response.data);
    })
  }

  useEffect(()=>{
    carregarConsulta()
  },[filtroAtivo])


  //tela home está renderizando o que eu tenho dentro do header
  return (
  
  //retorno da tela chamada no index.js do src
  <Styl.Container>
    <Header/>
    <Styl.AreaFiltro>
      <button type="button" onClick={()=>atualizaFiltroAtivo("todas")}>
        <FiltrarConsulta titulo="Todas" ativo={filtroAtivo === "todas"}/>
      </button>
      <button type="button" onClick={()=>atualizaFiltroAtivo("hoje")}>
        <FiltrarConsulta titulo="Hoje" ativo={filtroAtivo === "hoje"}/>
      </button>
      <button type="button" onClick={()=>atualizaFiltroAtivo("semana")}>
        <FiltrarConsulta titulo="Semana" ativo={filtroAtivo === "semana"}/>
      </button>
      <button type="button" onClick={()=>atualizaFiltroAtivo("mes")}>
        <FiltrarConsulta titulo="Mês" ativo={filtroAtivo === "mes"}/>
      </button>
      <button type="button" onClick={()=>atualizaFiltroAtivo("ano")}>
         <FiltrarConsulta titulo="Ano" ativo={filtroAtivo === "ano"}/>
      </button>
    </Styl.AreaFiltro> 

    <Styl.Titulo>
      <h3>Consultas</h3>
    </Styl.Titulo>

    <Styl.Conteudo>
      <ConsultaCartao/>
      <ConsultaCartao/>
      <ConsultaCartao/>
      <ConsultaCartao/>
      <ConsultaCartao/>
    </Styl.Conteudo>
    <Footer/>
  </Styl.Container>
  )
}


export default Home;
