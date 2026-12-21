
// Checkout Cakto do Caixa & Margem (oferta padrão 3bw67as), Etapa 4.
const CHECKOUT_URL = "https://pay.cakto.com.br/3bw67as";

document.querySelectorAll("[data-checkout-cta]").forEach((btn) => {
  if (CHECKOUT_URL && CHECKOUT_URL.startsWith("https://pay.cakto.com.br/")) {
    btn.setAttribute("href", CHECKOUT_URL);
  }
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-tab");
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(id)?.classList.add("active");
  });
});

document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".faq-item")?.classList.toggle("open");
  });
});
