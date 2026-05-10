function filterMenu(category) {

  // On récupère toutes les sections de la carte
  const sections = document.querySelectorAll('section');

  // On parcourt chaque section une par une
  sections.forEach(function(section) {

    // Si "all" est sélectionné, on affiche tout
    if (category === 'all') {
      section.style.display = 'block';

    // Si l'id de la section correspond au filtre, on l'affiche
    } else if (section.id === category) {
      section.style.display = 'block';

    // Sinon on la cache
    } else {
      section.style.display = 'none';
    }

  });
}