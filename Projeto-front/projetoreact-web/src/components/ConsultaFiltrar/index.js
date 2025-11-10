import filtro from "../../assets/filtro.png"
import * as Styl from './styles'

function FiltrarConsulta({titulo}) {
  //tela home está renderizando o que eu tenho dentro do header
  return (
  
  //retorno da tela chamada no index.js do src
  <Styl.Container>
    <img src={filtro} alt="Filtro"/>
    <span>{titulo}</span>
  </Styl.Container>
  )
}


export default FiltrarConsulta;
