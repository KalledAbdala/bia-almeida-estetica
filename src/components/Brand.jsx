import client from "../data/client.js";

export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#inicio" aria-label={`${client.name}, início`}>
      <img className="brand-logo" src={client.logo} alt="" />
      <span className="brand-copy"><strong>{client.name}</strong><small>{client.brandLine}</small></span>
    </a>
  );
}
