// Alterna a exibição das seções de esporte
function toggleInfo(id) {
  const section = document.getElementById(id);

  // Se já está aberta, fecha
  if (section.classList.contains("active")) {
    section.classList.remove("active");
    return;
  }

  // Fecha todas as outras
  document.querySelectorAll(".info-section").forEach(sec => {
    sec.classList.remove("active");
  });

  // Abre a clicada
  section.classList.add("active");
}

// Alterna menu hamburger
function toggleHamburger() {
  const menu = document.getElementById('hamburgerContent');
  menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}






