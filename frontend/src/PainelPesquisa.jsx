import { IconArrowRight, IconCircleCheck, IconCircleX, IconPlayerPlay, IconPlus } from '@tabler/icons-react'
import { situacoes } from './services/projetos.js'
import './painel-pesquisa.css'

const icones = [IconPlayerPlay, IconCircleCheck, IconCircleX]
const formatoData = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })

function DataTermino({ data }) {
  const partes = Object.fromEntries(formatoData.formatToParts(new Date(data + 'T00:00:00Z')).map(({ type, value }) => [type, value]))
  return <time dateTime={data} className="pesquisa-prazo__data">
    <strong>{partes.day}</strong><span>{partes.month.replace('.', '')}</span><span>{partes.year}</span>
  </time>
}

export default function PainelPesquisa({ dados, usuario, navegar, children }) {
  const estados = Object.entries(situacoes).map(([codigo, rotulo], i) => ({
    codigo, rotulo, Icone: icones[i], quantidade: dados?.situacoes[codigo] ?? 0,
  }))
  const total = estados.reduce((soma, estado) => soma + estado.quantidade, 0)
  const podeCriar = ['Administrador', 'Coordenador'].includes(usuario.perfil)
  return <main className="conteudo pesquisa-painel">
    <div className="pesquisa-painel__cabecalho">
      <div><h1>Painel de pesquisa</h1>{usuario.perfil === 'Coordenador' && <p>Projetos sob sua coordenação.</p>}</div>
      <div className="pesquisa-painel__acoes">
        <button className="link" onClick={() => navegar('/projetos')}>Ver projetos</button>
        {podeCriar && <button className="primario" onClick={() => navegar('/projetos/novo')}><IconPlus size={18} aria-hidden="true"/>Novo projeto</button>}
      </div>
    </div>
    {dados ? <div className="pesquisa-painel__grade">
      <section aria-labelledby="projetos-por-situacao">
        <h2 id="projetos-por-situacao">Projetos por situação</h2>
        <p>Total de projetos: {total}</p>
        {total > 0 && <div className="pesquisa-painel__barra" aria-hidden="true">
          {estados.filter(estado => estado.quantidade > 0).map(({codigo, quantidade}) =>
            <span key={codigo} data-situacao={codigo} style={{flexGrow: quantidade}}>{quantidade}</span>)}
        </div>}
        <dl className="pesquisa-painel__legenda">{estados.map(({codigo, rotulo, quantidade, Icone}) =>
          <div key={codigo}><dt><Icone size={20} aria-hidden="true"/>{rotulo}</dt><dd>{quantidade}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="proximos-terminos">
        <h2 id="proximos-terminos">Próximos términos</h2>
        <p>Projetos em andamento com término previsto nos próximos 90 dias.</p>
        {!dados.proximos.length ? <p className="vazio">Nenhum projeto nesse período.</p> :
          <ul className="pesquisa-prazo">{dados.proximos.map(projeto => <li key={projeto.idProjeto}>
            <button onClick={() => navegar('/projetos/' + encodeURIComponent(projeto.codigo))}>
              <DataTermino data={projeto.dataTermino}/><span>{projeto.titulo}</span><IconArrowRight size={20} aria-hidden="true"/>
            </button>
          </li>)}</ul>}
      </section>
    </div> : children}
  </main>
}
