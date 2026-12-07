"use strict";

// À compléter : numéro WhatsApp de l'école, format 2507XXXXXXXX (sans + ni espaces)
const WHATSAPP_ECOLE = "";

const $ = (id) => document.getElementById(id);

// Menu mobile
const menu = $("menu");
const bouton = $("menu-btn");
function reglerMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  bouton.setAttribute("aria-expanded", String(ouvert));
  bouton.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
}
bouton.addEventListener("click", () => reglerMenu(!menu.classList.contains("ouvert")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) reglerMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") reglerMenu(false); });

// Logo de secours si logo.png est absent
const logo = $("logo");
function logoAbsent() { logo.hidden = true; $("logo-secours").hidden = false; }
logo.addEventListener("error", logoAbsent);
if (logo.complete && logo.naturalWidth === 0) logoAbsent();

// Années calculées automatiquement depuis le 3 décembre 2018
const maintenant = new Date();
let annees = maintenant.getFullYear() - 2018;
if (maintenant < new Date(maintenant.getFullYear(), 11, 3)) annees--;
$("annees").textContent = annees;
$("annee").textContent = maintenant.getFullYear();

// Formulaire d'inscription
$("formulaire").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const statut = $("statut");
  $("resultat").hidden = true;

  const parent = $("parent").value.trim();
  if (!parent || !form.checkValidity()) {
    statut.textContent = "Veuillez remplir correctement le nom, le téléphone et le programme.";
    form.reportValidity();
    return;
  }

  const texte = [
    "Bonjour, je souhaite inscrire mon enfant à Paradis des Anges.",
    "Parent : " + parent,
    "Téléphone : " + $("telephone").value.trim(),
    "Programme : " + $("programme").value,
    "Message : " + ($("message").value.trim() || "-")
  ].join("\n");

  if (WHATSAPP_ECOLE) {
    window.open("https://wa.me/" + WHATSAPP_ECOLE + "?text=" + encodeURIComponent(texte), "_blank", "noopener,noreferrer");
    statut.textContent = "WhatsApp s'ouvre : appuyez sur Envoyer pour transmettre votre demande.";
    return;
  }

  $("resultat").value = texte;
  $("resultat").hidden = false;
  try {
    await navigator.clipboard.writeText(texte);
    statut.textContent = "Demande copiée mais pas encore envoyée : collez-la dans un message Instagram à l'école.";
  } catch {
    $("resultat").select();
    statut.textContent = "Demande pas encore envoyée : copiez le texte ci-dessous et envoyez-le à l'école sur Instagram.";
  }
});
