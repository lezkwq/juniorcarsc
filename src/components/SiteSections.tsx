import { Minus, Plus } from "@phosphor-icons/react";
import { useState } from "react";

import { Reveal } from "@/components/Reveal";
import {
  BrandLogo,
  RatingStars,
  WhatsAppLink,
} from "@/components/SitePrimitives";
import {
  differentials,
  faqs,
  navigation,
  reviews,
  serviceGroups,
  siteConfig,
  whatsappUrl,
} from "@/config/site";

function ServiceText({
  group,
}: {
  group: (typeof serviceGroups)[number];
}) {
  return (
    <article className="service-text">
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <div className="service-list">
        <span>Serviços contemplados</span>
        <ul>
          {group.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="hero-section" aria-labelledby="hero-title">
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero-bmw-grafite-vertical.jpg"
        />
        <img
          src="/images/hero-bmw-grafite.jpg"
          alt="BMW grafite em um ambiente automotivo com iluminação discreta"
          width="1792"
          height="1008"
          className="hero-image"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-overlay" />
      <div className="hero-content content-shell">
        <div className="hero-proof">
          <RatingStars />
          <span>
            {siteConfig.google.rating} no Google | {siteConfig.google.reviewCount} avaliações
          </span>
        </div>
        <h1 id="hero-title">Mecânica de confiança para o seu carro.</h1>
        <p className="hero-copy">
          Diagnóstico preciso, manutenção e reparação de veículos nacionais e
          importados em Tubarão. Cuide do seu carro com uma equipe que valoriza
          a transparência em cada serviço.
        </p>
        <WhatsAppLink>Agendar atendimento</WhatsAppLink>
        <p className="hero-kicker">Linha leve e utilitários, gasolina e diesel.</p>
      </div>
    </section>
  );
}

export function Differentials() {
  return (
    <section className="section-padding differentials-section">
      <div className="content-shell differentials-layout">
        <Reveal className="differentials-intro">
          <h2 className="section-title">
            Seu carro merece uma oficina em que você possa confiar.
          </h2>
          <p className="body-large">
            Da identificação do problema à entrega do veículo, você conta com
            atendimento profissional, explicações claras e cuidado em cada etapa
            do serviço.
          </p>
        </Reveal>
        <Reveal className="differentials-grid">
          {differentials.map((item) => (
            <article key={item.title} className="differential-item">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  const [engine, transmission, brakes, maintenance] = serviceGroups;

  return (
    <section id="servicos" className="section-padding services-section">
      <div className="content-shell">
        <Reveal className="section-heading-split">
          <h2 className="section-title">O cuidado que seu veículo precisa.</h2>
          <p className="body-large">
            Da revisão preventiva aos reparos mecânicos mais complexos, encontre
            o atendimento necessário para manter seu veículo em boas condições.
          </p>
        </Reveal>

        <Reveal className="service-feature">
          <ServiceText group={engine} />
          <figure className="photo-frame service-engine-photo">
            <img
              src="/images/bmw-motor-aberto.jpg"
              alt="BMW com capô aberto durante manutenção do motor na Júnior Car"
              width="1462"
              height="1076"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>

        <Reveal className="service-row">
          <ServiceText group={transmission} />
        </Reveal>

        <Reveal className="service-feature service-feature-reverse">
          <figure className="photo-frame service-brake-photo">
            <img
              src="/images/freio-porsche.jpg"
              alt="Pinça de freio vermelha Porsche durante serviço de manutenção"
              width="1094"
              height="1438"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <ServiceText group={brakes} />
        </Reveal>

        <Reveal className="service-row">
          <ServiceText group={maintenance} />
        </Reveal>

        <Reveal className="services-contact">
          <p>Precisa de ajuda para identificar o problema do seu carro?</p>
          <WhatsAppLink className="button button-dark">
            Conversar com a equipe
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}

export function TechnicalCapacity() {
  return (
    <section className="section-padding technical-section">
      <div className="content-shell technical-layout">
        <Reveal className="technical-content">
          <h2 className="section-title">
            Conhecimento técnico que faz a diferença.
          </h2>
          <div className="technical-copy">
            <p>
              Cada veículo possui suas particularidades. Na Júnior Car, a
              avaliação e a manutenção são realizadas com atenção aos
              componentes, ao funcionamento dos sistemas e às necessidades de
              cada automóvel.
            </p>
            <p>
              Atendemos veículos nacionais e importados, incluindo modelos de
              diferentes marcas e tecnologias, sempre buscando identificar o
              problema antes de definir o serviço necessário.
            </p>
          </div>
          <ul className="technical-list">
            <li>Veículos nacionais e importados.</li>
            <li>Linha leve e utilitários.</li>
            <li>Motores a gasolina e diesel.</li>
          </ul>
        </Reveal>
        <Reveal>
          <figure className="photo-frame technical-photo">
            <img
              src="/images/correntes-motor.jpg"
              alt="Sistema de correntes de distribuição de um motor em manutenção"
              width="1459"
              height="1078"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="section-padding about-section">
      <div className="content-shell about-layout">
        <Reveal className="about-photos">
          <figure className="photo-frame about-main-photo">
            <img
              src="/images/veiculo-elevador.jpg"
              alt="Volkswagen suspenso no elevador dentro da estrutura da Júnior Car em Tubarão"
              width="1102"
              height="1428"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="photo-frame about-secondary-photo">
            <img
              src="/images/interior-oficina.jpg"
              alt="Interior da oficina Júnior Car com veículos Land Rover"
              width="946"
              height="1663"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
        <Reveal className="about-content">
          <h2 className="section-title">Conheça a Júnior Car.</h2>
          <div className="about-copy">
            <p>
              Localizada no bairro São Martinho, em Tubarão, a Júnior Car Auto
              Mecânica oferece serviços de manutenção e reparação automotiva
              para veículos nacionais e importados.
            </p>
            <p>
              Desde 2021, a empresa atua com foco em atendimento profissional,
              transparência e cuidado com cada veículo.
            </p>
            <p>
              Aqui, você encontra uma equipe que entende a importância de manter
              seu carro em boas condições e valoriza a confiança construída a
              cada atendimento.
            </p>
          </div>
          <p className="about-complement">
            Sua oficina em Tubarão para manutenção preventiva, diagnóstico e
            reparação mecânica.
          </p>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-outline"
          >
            Conhecer nossa oficina
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="avaliacoes" className="section-padding reviews-section">
      <div className="content-shell">
        <Reveal className="reviews-heading">
          <h2 className="section-title">
            A confiança de quem já conhece nosso trabalho.
          </h2>
          <div className="reviews-summary">
            <strong>{siteConfig.google.rating}</strong>
            <div>
              <RatingStars />
              <p>
                Google | {siteConfig.google.reviewCount} avaliações
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal className="reviews-grid">
          {reviews.map((review) => (
            <blockquote key={review.name} className="review-item">
              <p>“{review.quote}”</p>
              <footer>{review.name}</footer>
            </blockquote>
          ))}
        </Reveal>
        <Reveal className="reviews-action">
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-outline"
          >
            Ver avaliações no Google
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const [openItem, setOpenItem] = useState<number | null>(0);

  return (
    <section className="section-padding faq-section">
      <div className="content-shell faq-layout">
        <Reveal>
          <h2 className="section-title">Perguntas frequentes.</h2>
          <p className="body-large">
            Informações importantes antes de conversar com nossa equipe.
          </p>
        </Reveal>
        <Reveal className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openItem === index;
            const answerId = `resposta-${index}`;
            return (
              <article key={item.question} className="faq-item">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenItem(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus aria-hidden="true" size={20} />
                    ) : (
                      <Plus aria-hidden="true" size={20} />
                    )}
                  </button>
                </h3>
                <div
                  id={answerId}
                  className="faq-answer"
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="section-padding contact-section">
      <div className="content-shell contact-layout">
        <Reveal className="contact-content">
          <h2 className="section-title">
            Estamos em Tubarão, prontos para atender você.
          </h2>
          <div className="contact-details">
            <div>
              <h3>Endereço</h3>
              <address>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.district}
                <br />
                {siteConfig.address.city}
                <br />
                CEP {siteConfig.address.postalCode}
              </address>
            </div>
            <div>
              <h3>WhatsApp e telefone</h3>
              <a href={`tel:${siteConfig.phoneInternational}`}>
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div>
              <h3>Instagram</h3>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.instagramHandle}
              </a>
            </div>
            <div>
              <h3>E-mail</h3>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <div>
              <h3>Horário de atendimento</h3>
              <p>
                {siteConfig.hours.days}
                <br />
                {siteConfig.hours.morning}
                <br />
                {siteConfig.hours.afternoon}
              </p>
            </div>
          </div>
          <div className="contact-actions">
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-outline"
            >
              Abrir no Google Maps
            </a>
            <WhatsAppLink className="button button-dark">
              Falar pelo WhatsApp
            </WhatsAppLink>
          </div>
        </Reveal>
        <Reveal className="map-frame">
          <iframe
            src={siteConfig.mapEmbedUrl}
            title="Localização da Júnior Car Auto Mecânica em Tubarão"
            width="600"
            height="500"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function FinalConversion() {
  return (
    <section className="conversion-section">
      <Reveal className="content-shell conversion-content">
        <h2>Seu carro precisa de atenção?</h2>
        <p>
          Converse com nossa equipe, explique o que está acontecendo com seu
          veículo e descubra como podemos ajudar.
        </p>
        <WhatsAppLink>Agendar atendimento pelo WhatsApp</WhatsAppLink>
      </Reveal>
    </section>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="content-shell">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#inicio" aria-label="Voltar ao início">
              <BrandLogo />
            </a>
            <p>{siteConfig.name}</p>
          </div>
          <div className="footer-column">
            <h2>Contato</h2>
            <address>
              {siteConfig.address.street}
              <br />
              {siteConfig.address.district}
              <br />
              {siteConfig.address.city}
            </address>
            <a href={`tel:${siteConfig.phoneInternational}`}>
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              {siteConfig.instagramHandle}
            </a>
          </div>
          <nav className="footer-column" aria-label="Navegação do rodapé">
            <h2>Navegação</h2>
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="footer-column">
            <h2>Atendimento</h2>
            <p>{siteConfig.hours.days}</p>
            <p>{siteConfig.hours.morning}</p>
            <p>{siteConfig.hours.afternoon}</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {currentYear} Júnior Car Auto Mecânica. Todos os direitos
            reservados.
          </p>
          <p>CNPJ {siteConfig.cnpj}</p>
        </div>
      </div>
    </footer>
  );
}
