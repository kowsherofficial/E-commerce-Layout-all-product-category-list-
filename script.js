document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;
  const total = images.length;
  let slideInterval;

  // Function to show specific slide
  function showSlide(n) {
    index = (n + total) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  // Auto slide function
  function startAutoSlide() {
    slideInterval = setInterval(() => {
      showSlide(index + 1);
    }, 60000); // 1 minute interval
  }

  // Stop + Restart Auto Slide
  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  // Manual Buttons
  prev.addEventListener("click", () => {
    showSlide(index - 1);
    resetAutoSlide();
  });

  next.addEventListener("click", () => {
    showSlide(index + 1);
    resetAutoSlide();
  });

  // Initialize
  showSlide(0);
  startAutoSlide();
});


// ================== CATEGORY & ALL PRODUCTS FILTER ==================
document.addEventListener("DOMContentLoaded", () => {
  const categoryBtn = document.getElementById("categoryBtn");
  const categoryList = document.getElementById("categoryList");
  const allProductsBtn = document.getElementById("allProductsBtn");
  const productCards = document.querySelectorAll(".product-card");

  // Toggle dropdown visibility
  categoryBtn.addEventListener("click", () => {
    categoryList.style.display = categoryList.style.display === "block" ? "none" : "block";
  });

  // Filter by category
  categoryList.addEventListener("click", (e) => {
    e.preventDefault();
    const selected = e.target.dataset.category;
    categoryList.style.display = "none"; // hide after select

    productCards.forEach(card => {
      if (selected === "all" || card.dataset.category === selected) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });

  // Show all products
  allProductsBtn.addEventListener("click", () => {
    productCards.forEach(card => card.style.display = "block");
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", (e) => {
    if (!e.target.matches("#categoryBtn")) {
      categoryList.style.display = "none";
    }
  });
});
