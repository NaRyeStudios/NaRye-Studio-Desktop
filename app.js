const descriptions={
  "Iyo":"Writing, author identity, poetry, screenplays, and the Iyo Numä creative world.",
  "NaRye Studios":"The central creative suite for writing, music, film, AI, and production tools.",
  "Gemini Sun Gemini Moon":"Astrology, Axis Praxis, and related interpretive creative tools.",
  "NaRye Legacy":"Family education, stewardship, and long-term legacy projects.",
  "NaRye Vault":"A private space for archives, protected works, and internal materials.",
  "NaRye Professional":"Business, professional services, operations, and studio infrastructure."
};

const selected=document.getElementById("selected-area");
const description=document.getElementById("selected-description");

document.querySelectorAll(".area-card").forEach(card=>{
  card.addEventListener("click",()=>{
    const area=card.dataset.area;
    if(area==="Iyo"){
      window.location.href="iyo/";
      return;
    }
    selected.textContent=area;
    description.textContent=descriptions[area]||"Connected projects will appear here as they are added.";
  });
});

import("./core/desktop.js").then(({ initDesktop }) => initDesktop());
