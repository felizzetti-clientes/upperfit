import { pageMetadata } from '@/data/seo';
import Image from 'next/image';
import { business } from '@/data/business';
import { environments } from '@/data/environments';
import { Cta, Icon } from '@/components/brand';
import { Photo } from '@/components/editorial';
import UpperFitHero from '@/components/ui/upper-fit-hero';
import AmbientOrb from '@/components/ambient-orb';
import Reveal from '@/components/reveal';
import OperatingHours from '@/components/operating-hours';

export const metadata = pageMetadata('/', 'Início', 'Conheça a Upper Fit Academia no bairro América, em Joinville. Musculação, Pilates, dança, lutas e spinning, com espaço kids, vestiários e estacionamento.');

const partners = [
  {name:'Wellhub', href:'https://wellhub.com/pt-br/search/partners/a057b4dc-bf9a-4dcd-bd3d-95ea888c9fb1/'},
  {name:'TotalPass', href:'https://totalpass.com/br/academias/cambruzzi-e-lima/'},
];

const modes = [
  {name:'Coletivas', detail:'A grade reúne funcional, calistenia e GAP, além de Pilates, yoga, zumba, Fit Dance e outras aulas em grupo.', href:'/aulas/?grupo=coletivas'},
  {name:'Lutas', detail:'Muay Thai e jiu-jítsu têm horários próprios na grade. Consulte os dias de cada modalidade.', href:'/aulas/?grupo=lutas'},
  {name:'Spinning', detail:'Aulas em bicicletas estacionárias, com horários próprios para quem quer incluir a bike na rotina.', href:'/aulas/?grupo=spinning'},
];

const strengthTopics = [
  {
    title:'Força para o dia a dia',
    text:'Treinar força ajuda a desenvolver e manter a musculatura que você usa para subir escadas, levantar de uma cadeira ou carregar compras. Máquinas, halteres e exercícios com o próprio peso são formas diferentes de trabalhar essa capacidade.',
  },
  {
    title:'Resistência para repetir movimentos',
    text:'A musculação também trabalha a resistência muscular, que é a capacidade de sustentar ou repetir um esforço. Fazer do treino um hábito pode contribuir para que essas tarefas continuem fazendo parte da sua rotina com mais segurança e confiança.',
  },
  {
    title:'Autonomia em diferentes fases da vida',
    text:'Objetivos e ritmos mudam com o tempo. O fortalecimento muscular pode contribuir para manter a autonomia no envelhecimento. Para quem está começando ou retomando a prática, a regularidade é um bom ponto de partida.',
  },
];

export default function Home() {
  return <>
    <UpperFitHero />

    <section className="frame section home-about" aria-labelledby="sobre" data-reveal>
      <div className="home-about-heading">
        <p className="eyebrow">Sobre a Upper Fit</p>
        <h2 id="sobre">Mais força para sua rotina. <em>Mais movimento para sua vida.</em></h2>
        <p>Da musculação às aulas em grupo, encontre uma forma de se movimentar que faça sentido para você.</p>
      </div>
      <div className="home-about-copy">
        <h3>Seis anos de atuação em Joinville</h3>
        <p>A Upper Fit faz parte da rotina de quem quer incorporar a atividade física ao dia a dia. Na unidade do bairro América, o salão reúne musculação, pesos livres e cardio, com aulas coletivas, spinning e lutas em horários próprios.</p>
        <h3>Um espaço para diferentes ritmos</h3>
        <p>Você pode chegar com um treino em mente, conhecer uma modalidade nova ou vir em companhia. A academia fica na Rua Orestes Guimarães, 720, e conta com recepção, vestiários, armários, estacionamento e espaço kids.</p>
        <Cta kind="text" href="/contato/#localizacao" icon="pin">Ver a localização</Cta>
      </div>
    </section>

    <section className="frame section home-movement" aria-labelledby="movimento" data-reveal>
      <div className="home-movement-intro">
        <p className="eyebrow">Musculação</p>
        <h2 id="movimento">Força que vai além do treino.</h2>
        <p>O trabalho de força feito no salão tem utilidade fora dele, em movimentos simples que você repete todos os dias.</p>
      </div>
      <div className="home-movement-topics">
        {strengthTopics.map(({title, text}) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
        <div className="home-movement-sources">
          <a href="https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view">Guia do Ministério da Saúde</a>
          <a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity">Atividade física na OMS</a>
        </div>
      </div>
    </section>

    <section className="night modes" data-reveal><div className="frame section modes-inner">
      <div><p className="eyebrow">Aulas e modalidades</p><h2>Diferentes formas de se movimentar.</h2><p>Além do treino de musculação, você pode experimentar uma aula coletiva, pedalar ou conhecer uma luta. Consulte a programação para planejar sua semana.</p><Cta kind="line" href="/aulas/">Consultar grade de aulas</Cta></div>
      <ul className="modes-list">{modes.map(({name, detail, href}) => <li key={name}><a href={href}>
        <div><h3>{name}</h3><p>{detail}</p></div><Icon name="external" />
      </a></li>)}</ul>
    </div></section>

    <section className="home-facilities" aria-labelledby="estrutura"><div className="frame section home-facilities-inner" data-reveal>
      <div>
        <p className="eyebrow">Estrutura</p>
        <h2 id="estrutura">Conheça a Upper Fit por dentro.</h2>
        <p>O salão tem máquinas de musculação, bancos, halteres, esteiras e outros aparelhos de cardio. Na chegada, a recepção é o ponto de contato para dúvidas sobre visitas, aulas e planos.</p>
        <p>A unidade também conta com área de descanso e um parquinho interno. Se pretende levar crianças, consulte a recepção sobre as condições de uso do espaço kids.</p>
        <Cta kind="text" href="/academia/">Conhecer a estrutura completa</Cta>
      </div>
      <div className="home-facilities-preview">
        <figure><div className="photo"><Image src="/assets/musculacao/foto-02.webp" fill alt="Máquinas de musculação alinhadas no salão da Upper Fit" sizes="(max-width: 740px) 90vw, 44vw" /></div><figcaption>Salão de musculação</figcaption></figure>
        <figure><div className="photo"><Photo scene={environments.recepcao} /></div><figcaption>Recepção</figcaption></figure>
      </div>
    </div></section>

    <section className="frame section home-consistency" aria-labelledby="continuidade" data-reveal>
      <p className="eyebrow">Regularidade e qualidade de vida</p>
      <h2 id="continuidade">O importante é continuar em movimento.</h2>
      <p>Se você está começando, escolha uma atividade de que gosta e um horário que cabe na semana. Se já treina, variar entre musculação, cardio e aulas pode ajudar a manter o interesse. Uma rotina possível deixa espaço para voltar mesmo depois de uma pausa.</p>
    </section>

    <section className="frame section home-plans" data-reveal><div className="home-plans-band">
      <div><p className="eyebrow">Planos</p><h2>Treine sozinho, em dupla ou em família</h2><p>Compare condições e modalidades incluídas. Conheça também as opções Teen e Sênior.</p></div><Cta href="/planos/" kind="line">Comparar planos</Cta>
    </div>
    <div className="home-partners">
      <div><h3>Já usa Wellhub ou TotalPass?</h3><p>A Upper Fit está nas duas plataformas. Consulte a página da academia no seu benefício para conferir a elegibilidade e as atividades disponíveis.</p></div>
      <div className="actions">{partners.map(({name,href}) => <Cta href={href} kind="line" icon="external" key={name}>{name}</Cta>)}</div>
    </div></section>

    <section className="night visit" aria-labelledby="visita"><AmbientOrb /><div className="frame visit-inner">
      <p className="eyebrow">Visite a Upper Fit</p><h2 id="visita">Conheça a academia<br />de perto</h2><p>Na primeira visita, vale conhecer o salão de musculação, conferir o espaço kids e perguntar à recepção quais aulas estão incluídas no plano que você está considerando.</p>
      <OperatingHours />
      <div className="actions"><Cta href={business.whatsapp} icon="whatsapp">Conversar no WhatsApp</Cta><Cta href="/contato/#localizacao" kind="line" icon="pin">Como chegar</Cta></div>
    </div></section>
    <Reveal />
  </>;
}


