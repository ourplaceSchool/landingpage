import React, { useState, useEffect } from 'react'

import {
  Button,
  Modal,
  Box,
  Typography,
} from '@mui/material';

import {
  Container,
  CardWrapper,
  Wrapper,
  Title,
  Information,
  CardContainer,
  Card,
  CardText,
  ImageBg1,
  ImageBg2,
  ImageBg3,
  ImageBg4,
  ImageBg5,
  TitleCard,
  InfoCard,
  SunIcon,
  HouseLogo,
  RainbowIcon,
  ManchaAmarela,
  ManchaLaranja,
} from './styles'

import { RotatingHeadline } from '../components/RotateText'
import AccordionList from '../components/Accordion';

const lifeLongTitles = [
  'A life long learning...',
  'Un aprendizaje para toda la vida...',
  'Um aprendizado para toda a vida...',
  'Un insegnamento per tutta la vita...',
  'Un apprentissage pour toute la vie...',
]

const useStyles = {
  mobile: {
    position: "absolute",
    top: "5%",
    left: "20px",
    width: '70%',
    backgroundColor: '#FEF5D0',
    padding: '30px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  mobileM: {
    position: "absolute",
    top: "5%",
    left: "25px",
    width: '70%',
    backgroundColor: '#FEF5D0',
    padding: '30px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  mobileL: {
    position: "absolute",
    top: "5%",
    left: "20px",
    width: '75%',
    backgroundColor: '#FEF5D0',
    padding: '30px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  tablet: {
    position: "absolute",
    top: "20%",
    left: "45px",
    width: '80%',
    backgroundColor: '#FEF5D0',
    padding: '30px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  laptop: {
    position: "absolute",
    top: "20%",
    left: "75px",
    width: '80%',
    backgroundColor: '#FEF5D0',
    padding: '30px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  laptopL: {
    position: "absolute",
    top: "20%",
    left: "20%",
    width: '55%',
    backgroundColor: '#FEF5D0',
    padding: '70px',
    outline: "none",
    border: 'none',
    borderRadius: '5px',
    color: '#1B6270',
  },
  primary: {
    color: '#AD4226',
  },
  darkPrimary: {
    color:'#1B6270',
  }
};


export default function Metodologia() {
  let [modalOpen1, setModalOpen1] = useState(false)
  let [modalOpen2, setModalOpen2] = useState(false)
  let [modalOpen3, setModalOpen3] = useState(false)
  let [modalOpen4, setModalOpen4] = useState(false)
  let [modalOpen5, setModalOpen5] = useState(false)

  function getWindowSize() {
    const {innerWidth, innerHeight} = window;
    return {innerWidth, innerHeight};
  }

  const [windowSize, setWindowSize] = useState(getWindowSize());

  useEffect(() => {
    function handleWindowResize() {
      setWindowSize(getWindowSize());
    }
    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  const responsiveness = (e) => {
    if(windowSize.innerWidth < 375){
      return e.current = useStyles.mobile
    } else if(windowSize.innerWidth < 425){
      return e.current = useStyles.mobileM
    } else if (windowSize.innerWidth < 768){
      return e.current = useStyles.mobileL
    } else if (windowSize.innerWidth < 1000){
      return e.current = useStyles.tablet
    } else if (windowSize.innerWidth < 1300){
      return e.current = useStyles.laptop
    } else {
      return e.current = useStyles.laptopL
    }
  }

  const classTypes = [
    {
      id: 'aula-individuais',
      title: 'Aulas Individuais',
      content: (
        <>
        100% personalizadas. 100% focadas em você.<br/>
        As aulas individuais permitem um plano totalmente adaptado às suas necessidades, com flexibilidade de ritmo, conteúdos e profundidade. Ideal para quem tem objetivos específicos, agenda mais complexa ou deseja acelerar o aprendizado.<br/>
        Aqui, o seu processo é prioridade.
        </>
      ),
    },
    {
      id: 'aula-grupo',
      title: 'Aulas em Grupo (até 4 alunos)',
      content: (
        <>
        Aprender em grupo, sem perder a personalização.<br/>
        Turmas reduzidas (máximo de 4 alunos) garantem participação ativa, troca de experiências e acompanhamento próximo.<br/>
        Os grupos são organizados por nível e objetivos semelhantes, mantendo o foco e a qualidade.<br/>
        Você aprende junto — mas continua sendo visto.
        </>
      ),
    },
    {
      id: 'aula-criancas',
      title: 'Aulas para Crianças',
      content: (
        <>
        Aprendizado leve, natural e significativo.<br/>
        As aulas para crianças são construídas a partir de metodologias lúdicas e interativas, respeitando a idade e o estágio de desenvolvimento. Trabalhamos vocabulário, compreensão e comunicação por meio de jogos, histórias e situações do cotidiano.<br/>
        O objetivo é criar familiaridade com o idioma e uma relação positiva com o aprendizado desde cedo.
        </>
      ),
    },
    {
      id: 'testes-proeficiencia',
      title: 'Preparação para Testes de Proficiência',
      content: (
        <>
        Preparação estratégica e direcionada para exames oficiais.<br/>
        Oferecemos acompanhamento específico para testes de proficiência em inglês e espanhol, com foco em estrutura de prova, gestão de tempo, prática orientada e desenvolvimento das habilidades exigidas.<br/>
        Você se prepara com método, segurança e clareza sobre o que será avaliado.
        </>
      ),
    },
  ]



  return (
    <Container id="metodologia">
        <Wrapper>
          <RotatingHeadline as={Title} items={lifeLongTitles} render={(t) => t} />
          <Information>
            Nossa metodologia de ensino de idiomas (inglês, espanhol, francês e italiano) é  baseada na criação de contextos significativos de aprendizagem, adaptados a cada faixa etária. Trabalhamos o idioma de forma natural por meio de atividades do dia a dia, como leitura, culinária, músicas, histórias, brincadeiras e desafios, promovendo um aprendizado contínuo, orgânico e eficiente.
            <br />
            <br />
            A abordagem segue o princípio do life-long learning, incentivando o contato constante com a língua ao longo do desenvolvimento do aluno. Dessa forma, o aprendizado acontece de maneira progressiva, respeitando o ritmo individual e fortalecendo a comunicação desde os primeiros níveis.
            <br />
            <br />
            A partir da alfabetização completa em língua portuguesa, utilizamos como referência o Common European Framework of Reference for Languages (CEFR). No ensino de inglês, seguimos também a Cambridge English Scale, e no ensino de espanhol, o Marco Común Europeo de Referencia para las Lenguas e a escala DELE (Diploma de Español como Lengua Extranjera).
            <br />
            <br />
            Esses referenciais orientam o acompanhamento do nível de proficiência de cada aluno e permitem um ensino individualizado, completo e alinhado às exigências das certificações oficiais.
          </Information>
        </Wrapper>

        <CardWrapper>
          {/* 3 to 6 years old */}
          <CardContainer>
            <Card>
              <ImageBg1 />
              <CardText>
                <TitleCard> 3 a 6 anos</TitleCard>
                <InfoCard>
                <Button
                  onClick={() => setModalOpen1(true)}
                  style={{ color: '#AD4226'}}
                >
                  Saiba mais...
                </Button>
                </InfoCard>
              </CardText>
            </Card>
            <Modal
              open={modalOpen1}
              onClose={() => setModalOpen1(false)}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box
                style={responsiveness(responsiveness)}
              >
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ textAlign: 'center' }}
                  style={useStyles.primary}
                >
                  3 a 6 anos
                </Typography>
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  style={useStyles.darkPrimary}
                >
                  <InfoCard>
                  É cientificamente comprovado que a introdução da música na primeira infância traz inúmeros benefícios para as crianças tais como: melhora no aprendizado, desenvolvimento da expressão corporal, estímulo da memória, auxílio na coordenação motora e desenvolvimento da linguagem e da criatividade.
                  </InfoCard>
                  <InfoCard>
                  Por isso, criamos o nosso método segundo o qual, por meio de muita música, brincadeiras e histórias, as crianças entram em contato com a sonoridade da língua (seja inglês, espanhol, italiano ou francês) e, com isso, aprendem o novo vocabulário de maneira eficaz e divertida, conseguindo se comunicar desde os primeiros momentos da vida da mesma forma como acontece com a própria língua materna. Tudo isso ao mesmo tempo em que se divertem e se beneficiam de estímulos psicomotores.
                  </InfoCard>
                </Typography>
                <HouseLogo />
              </Box>
            </Modal>

        {/* 7 to 9 years old */}

            <Card>
              <ImageBg2 />
              <CardText>
                <TitleCard> 7 a 9 anos</TitleCard>
                <InfoCard>
                <Button
                  onClick={() => setModalOpen2(true)}
                  style={{ color: '#AD4226'}}
                >
                  Saiba mais...
                </Button>
                </InfoCard>
              </CardText>
            </Card>
            <Modal
              open={modalOpen2}
              onClose={() => setModalOpen2(false)}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box
                style={responsiveness(responsiveness)}
              >
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ textAlign: 'center' }}
                  style={useStyles.primary}
                >
                  7 a 9 anos
                </Typography>
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  style={useStyles.darkPrimary}
                >
                  <InfoCard>
                  Ainda dentro do contexto das aulas lúdicas, com músicas, histórias e brincadeiras para o desenvolvimento do lado criativo das crianças, agora também já dispomos de sua capacidade de começarem a produzir pequenos registros escritos, através de jogos especialmente desenvolvidos para esta faixa etária!
                  </InfoCard>
                  <InfoCard>
                  Como a partir deste momento, as crianças já possuem alfabetização em português, passamos a utilizar livros didáticos e a trabalhar as quatro habilidades comunicativas segundo o Quadro Europeu Comum de Referência para as Línguas (e, no caso específico do inglês, também a Cambridge English Scale): compreensão auditiva (listening), compreensão escrita (reading), produção oral (speaking) e produção escrita (writing). Tudo sempre em alto astral e de forma bastante lúdica!
                  </InfoCard>
                </Typography>
                <SunIcon />
              </Box>
            </Modal>

          {/* 10 to 12 years old */}

            <Card>
              <ImageBg3 />
              <CardText>
                <TitleCard> 10 a 12 anos</TitleCard>
                <InfoCard>
                <Button
                  onClick={() => setModalOpen3(true)}
                  style={{ color: '#AD4226'}}
                >
                  Saiba mais...
                </Button>
                </InfoCard>
              </CardText>
            </Card>
            <Modal
              open={modalOpen3}
              onClose={() => setModalOpen3(false)}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box
                style={responsiveness(responsiveness)}
              >
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ textAlign: 'center' }}
                  style={useStyles.primary}
                >
                  10 a 12 anos
                </Typography>
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  style={useStyles.darkPrimary}
                >
                  <InfoCard>
                  Continuamos a proporcionar um aprendizado divertido e cheio de novidades, porém agora respeitando as ambições da idade e substituindo as brincadeiras infantis por desafios e jogos estruturantes, juntamente com a metodologia adaptada aos níveis propostos pelo Quadro Europeu Comum de Referência para as Línguas (e também pela Cambridge English Scale, no caso do inglês).
                  </InfoCard>
                  <InfoCard>
                  A partir dessa faixa etária, oferecemos também aos nossos alunos aulas de reforço escolar de inglês, espanhol, português, italiano e francês, caso seja necessário!
                  </InfoCard>
                  <InfoCard>
                  Recentemente, integramos ao nosso repertório bibliográfico livros preparatórios para os exames das certificações oficiais de proficiência: <strong>Cambridge, DELE, CELI e DELF/DALF</strong>.
                  </InfoCard>
                  <InfoCard>
                  Consulte-nos para maiores informações!
                  </InfoCard>
                </Typography>
                <RainbowIcon />
              </Box>
            </Modal>

          {/* 13 to 16 years old */}

            <Card>
              <ImageBg4 />
              <CardText>
                <TitleCard> 13 a 16 anos</TitleCard>
                <InfoCard>
                <Button
                  onClick={() => setModalOpen4(true)}
                  style={{ color: '#AD4226'}}
                >
                  Saiba mais...
                </Button>
                </InfoCard>
              </CardText>
            </Card>
            <Modal
              open={modalOpen4}
              onClose={() => setModalOpen4(false)}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box
                style={responsiveness(responsiveness)}
              >
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ textAlign: 'center' }}
                  style={useStyles.primary}
                >
                  13 a 16 anos
                </Typography>
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  style={useStyles.darkPrimary}
                >
                  <InfoCard>
                  Levando em consideração o universo dos adolescentes, as nossas aulas são concebidas de forma dinâmica e a partir de atividades estimulantes, de acordo com os interesses desta faixa etária.
                  </InfoCard>
                  <InfoCard>
                  Utilizamos os nossos testes de nível para ajudar a definir qual livro didático de apoio será o mais adequado para cada aluno, baseando-nos também no Quadro Europeu Comum de Referência para as Línguas (além da Cambridge English Scale no caso do inglês).
                  </InfoCard>
                  <InfoCard>
                  O nosso foco é no desenvolvimento e em um ensino personalizado, assim como em aulas de reforço e de acompanhamento escolar de inglês, espanhol, português, italiano e francês. Aderimos à nossa grade bibliográfica os livros preparatórios para os exames internacionais de proficiência: <strong>Cambridge, DELE, CELI e DELF/DALF</strong>.
                  </InfoCard>
                  <InfoCard>
                  Consulte-nos para maiores informações!
                  </InfoCard>
                </Typography>
                <ManchaLaranja />
              </Box>
            </Modal>

          {/* Adults */}

            <Card>
              <ImageBg5 />
              <CardText>
                <TitleCard> Adultos </TitleCard>
                <InfoCard>
                <Button
                  onClick={() => setModalOpen5(true)}
                  style={{ color: '#AD4226'}}
                >
                  Saiba mais...
                </Button>
                </InfoCard>
              </CardText>
            </Card>
            <Modal
              open={modalOpen5}
              onClose={() => setModalOpen5(false)}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box
                style={responsiveness(responsiveness)}
              >
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ textAlign: 'center' }}
                  style={useStyles.primary}
                >
                  Adultos
                </Typography>
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  style={useStyles.darkPrimary}
                >
                  <InfoCard>
                  Oferecemos aos nossos alunos adultos aulas personalizadas, utilizando como base o Quadro Europeu Comum de Referência para as Línguas (além da Cambridge English Scale no caso do ensino de inglês) para determinar os níveis de proficiência de cada um. A partir de nossa análise, passamos para o processo de concepção das aulas, com abordagens definidas segundo os pontos fortes e fracos e as demandas individuais de cada aluno, focando em seu desenvolvimento completo. Tudo isso sem perder a essência da nossa metodologia, pautada por um ensino afetivo e individualizado.
                  </InfoCard>
                </Typography>
                <ManchaAmarela />
              </Box>
            </Modal>
          </CardContainer>
        </CardWrapper>
        <AccordionList items={classTypes}/>
    </Container>
  )
}
