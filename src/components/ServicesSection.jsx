import { serviceGroups } from "../data/services.js";
import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";
import WorkCarousel from "./WorkCarousel.jsx";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function getServiceWhatsAppUrl(service) {
  const url = new URL(`https://wa.me/${client.whatsappPhone}`);
  const message = `Olá, Bia! Vi seu site e gostaria de saber mais sobre ${service.name}. Vi o valor de ${money.format(service.price)} por ${service.unit}. Você pode me passar mais informações e os horários disponíveis?`;
  url.searchParams.set("text", message);
  return safeExternalUrl(url.toString());
}

export default function ServicesSection() {
  return (
    <section className="services-section section-wrap" id="servicos" aria-labelledby="services-title">
      <SectionHeading titleId="services-title" eyebrow="Um cuidado para cada momento" title="Escolha o seu cuidado." description="Conheça os serviços de estética facial, corporal e maquiagem. Toque em agendar para conversar com a Bia sobre disponibilidade e indicação." />
      <WorkCarousel />
      <div className="service-groups">
        {serviceGroups.map((group, groupIndex) => (
          <section className="service-group" key={group.id} aria-labelledby={`${group.id}-title`} data-reveal>
            <div className="service-group-heading" data-reveal><span>0{groupIndex + 1}</span><div><h3 id={`${group.id}-title`}>{group.name}</h3><p>{group.intro}</p></div></div>
            <div className="service-grid">
              {group.services.map((service, index) => (
                <article className="service-card" key={service.name} style={{ "--card-delay": `${(index % 3) * 70}ms` }}>
                  <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{service.name}</h4><p>{service.description}</p>
                  <div className="service-card-bottom"><span className="service-price">{money.format(service.price)} <small>/ {service.unit}</small></span><a href={getServiceWhatsAppUrl(service)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${service.name} por ${money.format(service.price)} pelo WhatsApp`}>Consultar ↗</a></div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="price-note">{client.availabilityNote} Consulte também protocolos e pacotes especiais.</p>
    </section>
  );
}
