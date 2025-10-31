import React, { useState } from "react";
import "./Carousel.css";

const slides = [
  { id: 1, title: "Plano Básico", perk1 : "Anúncios",perk2 : "Níveis bloqueados" , perk3 :  "Sem suporte a dúvidas" , perk4 : "Notificação Normal" , color: "#1e1e2f" , img : "./logo.png"},
  { id: 2, title: "Plano Premium", perk1 : "Anúncios reduzidos",perk2 : "Níveis abertos" , perk3 :  "Suporte a dúvidas" , perk4 : "Notificação Inteligente" , color: "#1e1e2f", img : "./logo2.png"},
  { id: 3, title: "Plano VIP", perk1 : "Sem anúncios",perk2 : "Níveis abertos" , perk3 :  "Suporte a dúvidas" , perk4 : "Notificação Inteligente" , color: "#1e1e2f", img : "./logo3.png"},
];

export default function Carousel() {
  const [active, setActive] = useState(1);

  // Navega para o próximo slide
  const nextSlide = () => setActive((prev) => (prev + 1) % slides.length);

  // Navega para o slide anterior
  const prevSlide = () => setActive((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="carousel-container">
      <button className="arrow left" onClick={prevSlide}>←</button>

      <div className="carousel">
        {slides.map((slide, index) => {
          const offset = index - active;
          const direction = offset === 0 ? "active" : offset < 0 ? "left" : "right";

          return (
            <div
              key={slide.id}
              className={`card ${direction} aumentar`} 
              style={{ backgroundColor: slide.color }}
            ><img src = {slide.img}></img>
              <h2>{slide.title}</h2>
              <ul>
                <li>{slide.perk1}</li>
                 <li>{slide.perk2}</li>
                  <li>{slide.perk3}</li>
                   <li>{slide.perk4}</li>
                    <li className = "sair">{slide.perk1}</li>
                 <li className = "sair">{slide.perk2}</li>
                  <li className = "sair">{slide.perk3}</li>
                   <li className = "sair">{slide.perk4}</li>
                </ul>
              <button className="view">Adquirir</button>
            </div>
          );
        })}
      </div>

      <button className="arrow right" onClick={nextSlide}>→</button>
    </div>
  );
}
