import { useState } from "react";
import "./App.css";
import "./marque.css";
import Card from "./assets/components/card/Card";
import Card2 from "./assets/components/cardv2/Card2";
import CardInfo from "./assets/components/CardInfo/CardInfo";
import Carousel from "./assets/components/slider/Carousel";
import TestimonialSection from "./assets/components/testimonilSldier/Testimonial";
import Header from "./assets/components/header/header";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <div className="globalContainer">
        <div className="aprendizado_card">
          <Card2
            content={
              <>
                <h2>Leia Menos.Aprenda Mais.</h2>
                <p className="descAprendizado">
                  Passe menos tempo lendo documentação e mais tempo construindo!
                  Aprenda a criar algoritmos do seu telefone e siga o caminho
                  dos desenvolvedores da SecApp.
                </p>
                <p className="descAprendizado2">
                  <strong>Alunos do SecApp aprendem 10x mais rápido : </strong>
                </p>
                <div className="wrapBarra1">
                  <div className="barra_text">
                    <p>Outros Aplicativos</p>
                    <p>1x</p>
                  </div>
                  <div className="barra"></div>
                </div>
                <div className="wrapBarra2">
                  <div className="barra_text">
                    <p>SecApp</p>
                    <p>100x</p>
                  </div>

                  <div className="barra"></div>
                </div>
              </>
            }
            img="./telefone2menor.png"
          ></Card2>
        </div>
      </div>
      <div className="manHolder">
        <div class="content">
          <h2>
            Todos deveriam saber se <br></br>cuidar online{" "}
          </h2>
          <p style={{ width: "60%", fontSize: "1.2rem" }}>
            Em um mundo cada vez mais digital, saber como se proteger é
            fundamental para evitar problemas graves. É como aprender a se
            proteger no mundo físico, mas no ambiente digital, onde as ameaças
            podem ser mais difíceis de identificar.
          </p>
        </div>

        <div className="marquee-container">
          <div className="marquee">
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos/uni1.png" alt="Imagem 1"></img>
            </div>
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos//uni3.png" alt="Imagem 1"></img>
            </div>
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos/uni6.png" alt="Imagem 1"></img>
            </div>
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos/uni1.png" alt="Imagem 1"></img>
            </div>
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos/uni3.png" alt="Imagem 1"></img>
            </div>
            <div className="imgSlideContainer">
              <p>Apoiador</p>
              <img src="./uniLogos/uni6.png" alt="Imagem 1"></img>
            </div>
          </div>
        </div>
      </div>
      <div className="globalContainer">
        <div>
          <TestimonialSection />
        </div>
        <Carousel></Carousel>
      </div>
      <footer>
        <img className="bgfooter" src="./footer.png"></img>
        <div className="footer">
          <div className="footerDireito">
            <img src="./sec.png"></img>
            <p>@All rights Reserved to AJB</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
