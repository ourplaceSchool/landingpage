import React from "react";
import {
  Container,
  Title,
  Wrapper,
  Box,
  Info,
  Information,
  SubTitle,
  Button,
  Listing,
  List,
  GreenFrame,
} from "./styles";

export default function Parceiro() {
  return (
    <Container id="parceiro">
      <Title>Seja Nosso Parceiro</Title>
      <Wrapper>
        <Box>
        <GreenFrame />
          <Info>
            <SubTitle>
              Leve o ensino de idiomas para sua escola ou empresa
            </SubTitle>
            <Information>
              Na <b>Our Place</b>, acreditamos que aprender um novo idioma abre
              portas para o mundo! Por isso, oferecemos parcerias estratégicas
              para escolas e empresas, levando uma metodologia dinâmica e
              interativa para seus alunos e colaboradores.
              <br />
              <br />
              Para <b>escolas</b>: complementamos o seu currículo com aulas
              envolventes de inglês, espanhol, italiano, francês e de reforço
              de português, alinhadas ao nível e às necessidades dos alunos.
              <br />
              <br />
              Para <b>empresas</b>: potencialize a sua equipe com cursos
              personalizados, focados em comunicação para o ambiente corporativo
              e internacional.
              <br />
              <br />
            </Information>
              <Listing>
                <List>
                    <li>Metodologia inovadora e personalizada;</li>
                    <li>Aulas presenciais ou online;</li>
                    <li>Parceria flexível e adaptável ao seu espaço e rotina.</li>
                </List>
              </Listing>
            <Button>
              <a
                href="https://wa.me/5511999610535"
                target="blank"
                style={{
                  textDecoration: "none",
                  color: "white",
                }}
              >
                Clique aqui para saber mais!
              </a>
            </Button>
          </Info>
        </Box>
      </Wrapper>
    </Container>
  );
}
