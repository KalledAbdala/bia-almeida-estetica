import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section section-wrap" id="avaliacoes" aria-labelledby="testimonials-title">
      <SectionHeading titleId="testimonials-title" eyebrow="Palavras que aquecem" title="O cuidado fica na memória." description="Alguns feedbacks que a Bia compartilhou no destaque público “Depoimentos” do Instagram." />
      <div className="testimonial-grid">
        <article className="testimonial-card" data-reveal>
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>Como sempre, sua make fez sucesso 😍 E, claro, após 12 horas, intacta e com dó de tirar 🤣😅</p>
          <a href={safeExternalUrl(client.testimonialsUrl)} target="_blank" rel="noopener noreferrer">Ver no Instagram ↗</a>
          <span className="testimonial-stars" aria-hidden="true">♥</span>
        </article>
        <article className="testimonial-card" data-reveal>
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>Dura mesmo, Bia! Eu amei quando fui maquiada por você. Fui em uma festa e dancei, pulei, suei... me diverti por horas e a make tava lá, linda. Meu cabelo já estava de louca, mas a make perfeita 🥰❣️</p>
          <a href={safeExternalUrl(client.testimonialsUrl)} target="_blank" rel="noopener noreferrer">Ver no Instagram ↗</a>
          <span className="testimonial-stars" aria-hidden="true">♥</span>
        </article>
      </div>
      <p className="testimonial-note">Mensagens reproduzidas do destaque público “Depoimentos”. As clientes não são identificadas no site.</p>
    </section>
  );
}
