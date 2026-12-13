const note=document.getElementById("launcher-note");
document.querySelectorAll(".app-card").forEach(card=>{
  card.addEventListener("click",()=>{
    const path=card.dataset.path;
    if(path){ location.href=path; return; }
    note.textContent=`${card.dataset.app} — coming soon.`;
  });
});