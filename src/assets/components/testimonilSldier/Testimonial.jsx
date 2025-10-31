import React, { useState, useEffect, useRef } from "react";
import './TestimonialSection.css'; 

const testimonials = [
  {
    id: 1,
    name: "Ana Paula Souza",
    designation: "Professora, InovaTech",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    text: "O produto transformou nossos negócios. A eficiência e o desempenho superaram todas as nossas expectativas.",
    rating: 5,
    company: "TechVision Brasil"
  },
  {
    id: 2,
    name: "Ricardo Oliveira",
    designation: "Diretor de Tecnologia, InovaTech",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    text: "Serviço e suporte excepcionais. A equipe foi além do esperado e garantiu uma experiência realmente incrível.",
    rating: 5,
    company: "InovaTech"
  },
  {
    id: 3,
    name: "Camila Rodrigues",
    designation: "Diretora de Marketing, GlobalTec",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    text: "Resultados incríveis e suporte exemplar. A dedicação da equipe fez toda a diferença para o nosso sucesso.",
    rating: 4,
    company: "GlobalTec"
  },
  {
    id: 4,
    name: "Lucas Almeida",
    designation: "Gerente de Vendas, DataFlow",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    text: "A melhor decisão para nossa startup. O retorno foi surpreendente e superou todas as nossas expectativas.",
    rating: 5,
    company: "StartupPro Brasil"
  },
  {
    id: 5,
    name: "Fernanda Martins",
    designation: "Gerente de Produto, DataFlow",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    text: "Qualidade excepcional e atenção aos detalhes. Trouxe resultados reais e melhorou o trabalho da equipe.",
    rating: 5,
    company: "DataFlow Brasil"
  }
];



const TestimonialCard = ({ testimonial }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img
          src={imageError ? "https://images.unsplash.com/photo-1633332755192-727a05c4013d" : testimonial.image}
          alt={testimonial.name}
          onError={() => setImageError(true)}
          className="testimonial-image"
          loading="lazy"
        />
        <div className="testimonial-info">
          <h3 className="testimonial-name">{testimonial.name}</h3>
          <p className="testimonial-designation">{testimonial.designation}</p>
          <div className="testimonial-rating">
            {[...Array(testimonial.rating)].map((_, index) => (
              <span key={index} className="star">★</span>
            ))}
          </div>
        </div>
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <div className="testimonial-footer">
        <p className="testimonial-company">Empresa: {testimonial.company}</p>
      </div>
    </div>
  );
};

const TestimonialSection = () => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollWidth = scrollContainer.scrollWidth;
    const animationDuration = scrollWidth * 0.015;

    scrollContainer.style.setProperty("--scroll-width", `${-scrollWidth}px`);
    scrollContainer.style.setProperty("--animation-duration", `${animationDuration}s`);
  }, []);

  return (
    <div className="testimonial-section">
      <div className="testimonial-header">
        <h2>Nossos Clientes Dizem</h2>
        <p>Por nossa alta qualidade ganhamos confiança nacional </p>
      </div>

      <div
        className="testimonial-slider-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={scrollRef}
          className="testimonial-slider"
          style={{
            animation: isHovered ? "none" : "scroll var(--animation-duration) linear infinite"
          }}
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.id}-${index}`} testimonial={testimonial} />
          ))}
        </div>

        <div className="gradient-overlay-left"></div>
        <div className="gradient-overlay-right"></div>
      </div>
    </div>
  );
};

export default TestimonialSection;
