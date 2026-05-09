import React from 'react'

import {
  Container,
  Wrapper,
  WhiteWrapper,
  SubTitle,
  Information,
  SunIcon,
  HouseLogo,
  RainbowIcon,
  ManchaLaranja,
} from './styles'

export default function Servicos() {
  return (
    <Container>
        <Wrapper id="aula-ingles">
          <SubTitle>Aulas de Inglês</SubTitle>
          <Information>
            Aprenda inglês para usar — não apenas para estudar. <br/>
            Nossas aulas são personalizadas de acordo com seus objetivos: viagens, carreira, entrevistas, apresentações, conversação, mudança de país ou desenvolvimento pessoal. Trabalhamos com situações reais, vocabulário aplicado e prática constante de fala. <br/>
            Você desenvolve fluência com segurança e naturalidade, no seu ritmo e com acompanhamento próximo. <br/>
            As aulas podem acontecer online ou presencialmente — inclusive na sua casa — oferecendo conforto, praticidade e um ambiente familiar para potencializar o aprendizado.
          </Information>
          <SunIcon />
        </Wrapper>
        <WhiteWrapper id="aula-espanhol">
          <SubTitle>Aulas de Espanhol</SubTitle>
          <Information>
            Espanhol para se comunicar com confiança no mundo real.
            <br/>
            As aulas são adaptadas ao seu nível e às suas metas: negócios, intercâmbio, viagens, certificações ou comunicação profissional. Trabalhamos diferenças culturais, expressões autênticas e contextos reais de uso do idioma.
            <br/>
            O foco é desenvolver compreensão, fala e escrita de forma equilibrada e funcional.
            <br/>
            As aulas podem acontecer online ou presencialmente — inclusive na sua casa — oferecendo conforto, praticidade e um ambiente familiar para potencializar o aprendizado.
          </Information>
          <HouseLogo />
        </WhiteWrapper>
        <Wrapper id="aula-individuais">
          <SubTitle>Aulas Individuais</SubTitle>
          <Information>
            100% personalizadas. 100% focadas em você.
            <br/>
            As aulas individuais permitem um plano totalmente adaptado às suas necessidades, com flexibilidade de ritmo, conteúdos e profundidade. Ideal para quem tem objetivos específicos, agenda mais complexa ou deseja acelerar o aprendizado.
            <br/>
            Aqui, o seu processo é prioridade.
          </Information>
        </Wrapper>
        <WhiteWrapper id="aula-grupo">
          <SubTitle>Aulas em Grupo (até 4 alunos)</SubTitle>
          <Information>
            Aprender em grupo, sem perder a personalização.
            <br/>
            Turmas reduzidas (máximo de 4 alunos) garantem participação ativa, troca de experiências e acompanhamento próximo. Os grupos são organizados por nível e objetivos semelhantes, mantendo o foco e a qualidade.
            <br/>
            Você aprende junto — mas continua sendo visto.
          </Information>
          <RainbowIcon />
        </WhiteWrapper>
        <Wrapper id="aula-criancas">
          <SubTitle>Aulas para Crianças</SubTitle>
          <Information>
            Aprendizado leve, natural e significativo.
            <br/>
            As aulas para crianças são construídas a partir de metodologias lúdicas e interativas, respeitando a idade e o estágio de desenvolvimento. Trabalhamos vocabulário, compreensão e comunicação por meio de jogos, histórias e situações do cotidiano.
            <br/>
            O objetivo é criar familiaridade com o idioma e uma relação positiva com o aprendizado desde cedo.
          </Information>
        </Wrapper>
        <WhiteWrapper id="testes-proeficiencia">
          <SubTitle>Preparação para Testes de Proficiência</SubTitle>
          <Information>
            Preparação estratégica e direcionada para exames oficiais.
            <br/>
            Oferecemos acompanhamento específico para testes de proficiência em inglês e espanhol, com foco em estrutura de prova, gestão de tempo, prática orientada e desenvolvimento das habilidades exigidas.
            <br/>
            Você se prepara com método, segurança e clareza sobre o que será avaliado.
          </Information>
          <ManchaLaranja />
        </WhiteWrapper>
    </Container>
  )
}
