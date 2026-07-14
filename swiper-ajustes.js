// https://codepen.io/the_androgyne/pen/wBaZMvY

$(function() {
  const swiper = new Swiper('.swiper', {
    // Parámetros opcionales
    direction: 'horizontal',
    speed: 500,
    loop: true,                 // Mantiene la navegación infinita
    loopAdditionalSlides: 2,    // Fuerza a Swiper a clonar suficientes slides para evitar espacios vacíos
    observer: true,             // Monitorea cambios en el contenedor del Swiper
    observeParents: true,       // Monitorea cambios en los elementos padres (útil para que cargue bien)
    
    // CONFIGURACIÓN PARA MÓVIL (Por defecto)
    slidesPerView: 2,
    spaceBetween: 110,
    
    // CONFIGURACIÓN PARA PANTALLAS GRANDES
    breakpoints: {
      900: {
        slidesPerView: 1,
        spaceBetween: 20
      }
    },
    
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  // Forzar una actualización justo después de inicializar para asegurar que renderice las 2 cajas en escritorio
  setTimeout(() => {
    swiper.update();
  }, 100);

  function filterSlides(filterValue) {
    const slides = swiper.slides; // Get all slides in the carousel

    slides.forEach((slide) => {
      const slideFilter = slide.dataset.filter; // Get the filter attribute value

      if (filterValue === 'all' || slideFilter === filterValue || slideFilter === "all") {
        slide.style.display = ''; // Show the slide
      } else {
        slide.style.display = 'none'; // Hide the slide
      }
    });

    // Update the Swiper to reflect the changes in DOM
    swiper.update();
    
    setTimeout(() => {
        swiper.slideTo(0);
    }, "500"); 
  }

  // Example: On a select
  document.getElementById('filter').addEventListener('change', function () {
    filterSlides(this.value);
  });
  
});