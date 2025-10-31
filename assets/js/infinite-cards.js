// assets/js/infinite-cards.js
document.addEventListener('DOMContentLoaded', function () {
  const container = document.getElementById('infiniteCards');
  if (!container) return;

  // === ADD YOUR IMAGES HERE ===
  const cards = [
    { 
      img:"{{asset images/apf-card-1.png}}", 
      title: "APF", 
    //   link: "/tag/ai" 
    },
    { 
      img: "{{asset 'images/digitalocean-logo.png'}}", 
      title: "Design Magic", 
      link: "/tag/design" 
    },
    { 
      img: "{{asset 'images/infinite-card-3.jpg'}}", 
      title: "Code Craft", 
      link: "/tag/code" 
    },
    { 
      img: "{{asset 'images/infinite-card-4.jpg'}}", 
      title: "Future Tech", 
      link: "/tag/tech" 
    }
    // Add more cards like this:
    // { img: "{{asset 'images/your-image.jpg'}}", title: "Title", link: "/page" },
  ];

  const cardHTML = cards.map(card => `
    <a href="${card.link}" class="scroll-card" aria-label="${card.title}">
      <img src="${card.img}" alt="${card.title}" loading="lazy">
    </a>
  `).join('');

  container.innerHTML = cardHTML + cardHTML; // Duplicate for infinite loop
});