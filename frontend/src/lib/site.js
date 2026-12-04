export const BRAND = "Fase 220";
export const PHONE = "5511955550473";
export const PHONE_DISPLAY = "(11) 95555-0473";
export const HOURS = "Seg a Sáb • 08h às 19h";
export const CITIES = ["Mogi das Cruzes", "Suzano", "Poá", "Outra cidade do Alto Tietê"];
export const SERVICES = [
  "Quadro de Disjuntores",
  "Iluminação e Lustres",
  "Tomadas e Pontos 110V/220V",
  "Carregador Veicular (ponto já preparado)",
  "Outro serviço elétrico residencial",
];

export const waLink = (text) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const buildMessage = ({ city, service, bairro, details }) => {
  let msg = `Olá! Vim pelo site da Fase 220 e gostaria de um orçamento.\n\nServiço: ${service}\nCidade: ${city}`;
  if (bairro?.trim()) msg += `\nBairro/condomínio: ${bairro.trim()}`;
  if (details?.trim()) msg += `\nDetalhe: ${details.trim()}`;
  return msg;
};

export const openWhatsapp = (service = "Orçamento elétrico residencial") => {
  window.open(waLink(`Olá! Vim pelo site da Fase 220 e gostaria de um orçamento para: ${service}.`), "_blank", "noopener");
};
