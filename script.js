const CONFIG = {
  whatsapp: "5561999674402",
  phoneLabel: "+55 61 99967-4402",
  email: "evandrossoares@terra.com.br",
};

const form = document.querySelector("#leadForm");
const formNote = document.querySelector("#formNote");
const emailButton = document.querySelector("#emailButton");

const encode = (value) => encodeURIComponent(value);

function getFormData() {
  return {
    name: document.querySelector("#name").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    email: document.querySelector("#email").value.trim(),
    area: document.querySelector("#area").value,
    urgency: document.querySelector("#urgency").value,
    summary: document.querySelector("#summary").value.trim(),
    consent: document.querySelector("#consent").checked,
  };
}

function buildMessage(data) {
  return [
    "Olá, Dr. Evandro. Quero solicitar uma triagem para consulta jurídica.",
    "",
    `Nome: ${data.name}`,
    `WhatsApp: ${data.phone}`,
    `E-mail: ${data.email}`,
    `Área: ${data.area}`,
    `Urgência: ${data.urgency}`,
    "",
    "Resumo do caso:",
    data.summary,
  ].join("\n");
}

function whatsappLink(message) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encode(message)}`;
}

function emailLink(message) {
  return `mailto:${CONFIG.email}?subject=${encode("Solicitação de consulta jurídica")}&body=${encode(message)}`;
}

function validate(data) {
  return data.name && data.phone && data.email && data.area && data.urgency && data.summary && data.consent;
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.setAttribute(
    "href",
    whatsappLink("Olá, Dr. Evandro. Gostaria de informações para contratar uma consulta jurídica.")
  );
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener");
});

document.querySelectorAll("[data-email]").forEach((link) => {
  link.setAttribute(
    "href",
    `mailto:${CONFIG.email}?subject=${encode("Solicitação de consulta jurídica")}`
  );
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = getFormData();

  if (!validate(data)) {
    formNote.textContent = "Preencha todos os campos e confirme a autorização de contato.";
    return;
  }

  localStorage.setItem("consultaJuridicaLead", JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
  window.open(whatsappLink(buildMessage(data)), "_blank", "noopener");
  formNote.textContent = `Triagem preparada. Se o WhatsApp não abrir, envie mensagem para ${CONFIG.phoneLabel}.`;
});

emailButton.addEventListener("click", () => {
  const data = getFormData();

  if (!validate(data)) {
    formNote.textContent = "Preencha todos os campos e confirme a autorização de contato antes de abrir o e-mail.";
    return;
  }

  localStorage.setItem("consultaJuridicaLead", JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
  window.location.href = emailLink(buildMessage(data));
  formNote.textContent = "Abrindo o aplicativo de e-mail do visitante. Se nada abrir, verifique se há um app de e-mail configurado.";
});
