import { useState } from 'react'
import { IconPencil, IconPlus, IconSearch, IconTrash, IconUsers } from '@tabler/icons-react'
import { tiposPessoa } from './services/cadastros.js'
import './participantes-pesquisa.css'

const normalizar = texto => String(texto ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR')

function iniciais(nome) {
  return nome.trim().split(/\s+/).slice(0, 2).map(parte => parte[0]).join('').toLocaleUpperCase('pt-BR')
}

export default function ListaParticipantes({ dados, admin, ocupado, abrir, excluir }) {
  const [busca, setBusca] = useState('')
  const [tipo, setTipo] = useState('')
  const termo = normalizar(busca.trim())
  const lista = dados.filter(pessoa => (!tipo || pessoa.tipo === tipo) &&
    [pessoa.nome, pessoa.emailInstitucional, tiposPessoa[pessoa.tipo]].some(campo => normalizar(campo).includes(termo)))

  return <section className="participantes-pesquisa">
    <div className="participantes-pesquisa__cabecalho">
      <div className="participantes-pesquisa__identidade">
        <span className="participantes-pesquisa__simbolo"><IconUsers size={24} aria-hidden="true"/></span>
        <div><h1>Participantes</h1><p>Pessoas vinculadas à pesquisa.</p></div>
      </div>
      {admin && <button className="primario" disabled={ocupado} onClick={() => abrir({})}>
        <IconPlus size={19} aria-hidden="true"/> Novo cadastro
      </button>}
    </div>
    <div className="participantes-pesquisa__filtros">
      <label className="participantes-pesquisa__busca">
        <IconSearch size={19} aria-hidden="true"/>
        <input type="search" aria-label="Buscar participantes" placeholder="Buscar por nome, e-mail ou categoria"
          value={busca} onChange={evento => setBusca(evento.target.value)}/>
      </label>
      <select aria-label="Categoria" value={tipo} onChange={evento => setTipo(evento.target.value)}>
        <option value="">Todas as categorias</option>
        {Object.entries(tiposPessoa).map(([chave, rotulo]) => <option key={chave} value={chave}>{rotulo}</option>)}
      </select>
      <p role="status">{lista.length} {lista.length === 1 ? 'participante' : 'participantes'}</p>
    </div>
    {lista.length === 0 ? <p className="cartao">{dados.length ? 'Nenhum participante encontrado para os filtros selecionados.' : 'Nenhum participante cadastrado.'}</p> :
      <div className="participantes-pesquisa__tabela" role="region" aria-label="Lista de participantes" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Participante</th><th scope="col">Contato</th><th scope="col">Categoria</th>
            {admin && <th scope="col">Ações</th>}</tr></thead>
          <tbody>{lista.map(pessoa => {
            return <tr key={pessoa.id}>
              <th scope="row"><span className="participantes-pesquisa__pessoa">
                <span className="participantes-pesquisa__iniciais" aria-hidden="true">{iniciais(pessoa.nome)}</span>{pessoa.nome}
              </span></th>
              <td>{pessoa.emailInstitucional}</td>
              <td><span className="participantes-pesquisa__categoria" data-tipo={pessoa.tipo}>{tiposPessoa[pessoa.tipo] ?? pessoa.tipo}</span></td>
              {admin && <td><span className="participantes-pesquisa__acoes">
                <button type="button" disabled={ocupado} onClick={() => abrir(pessoa)} aria-label={'Editar ' + pessoa.nome} title="Editar">
                  <IconPencil size={18} aria-hidden="true"/>
                </button>
                <button type="button" disabled={ocupado} onClick={() => excluir(pessoa)} aria-label={'Excluir ' + pessoa.nome} title="Excluir">
                  <IconTrash size={18} aria-hidden="true"/>
                </button>
              </span></td>}
            </tr>
          })}</tbody>
        </table>
      </div>}
  </section>
}
