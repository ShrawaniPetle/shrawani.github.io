document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('#productGrid .product-card');

  if (filterButtons.length && products.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        products.forEach((product) => {
          const productCategory = product.dataset.category;
          if (category === 'all' || productCategory === category) {
            product.style.display = 'flex';
            requestAnimationFrame(() => {
              product.style.opacity = '1';
              product.style.transform = 'translateY(0)';
            });
          } else {
            product.style.opacity = '0';
            product.style.transform = 'translateY(10px)';
            setTimeout(() => {
              product.style.display = 'none';
            }, 200);
          }
        });
      });
    });
  }
});

