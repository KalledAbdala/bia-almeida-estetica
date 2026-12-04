import client from "../data/client.js";
import SectionHeading from "./SectionHeading.jsx";

export default function AboutSection() {
  return (
    <section className="about-section" id="sobre" aria-labelledby="about-title">
      <div className="about-inner section-wrap">
        <div className="about-mark" data-reveal>
          <div className="about-mark-card">
            <img src={client.logo} alt={`Logo de ${client.name}`} loading="lazy" />
          </div>
          <i aria-hidden="true" />
        </div>
        <div className="about-copy" data-reveal>
          <SectionHeading eyebrow="Um olhar cuidadoso" title="Beleza que começa em você." />
          <p>Há {client.experienceYears} anos trabalhando com beleza e autocuidado, Bia reúne cuidados para pele, corpo e maquiagem em uma experiência pensada para valorizar o jeito de cada pessoa.</p>
          <div className="about-tags"><span>Pele</span><span>Corpo</span><span>Make</span><span>{client.location}</span></div>
        </div>
      </div>
    </section>
  );
}
