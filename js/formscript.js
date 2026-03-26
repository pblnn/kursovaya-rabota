document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.4 },
  );

  document
    .querySelectorAll(".fade-in, .fade-up, .fade-left, .fade-right")
    .forEach((el) => observer.observe(el));

  const toHomeBtn = document.getElementById("ToHome2");
  if (toHomeBtn) {
    toHomeBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  const tgBtn = document.getElementById("tgBtn");
  if (tgBtn) {
    tgBtn.addEventListener("click", () => {
      window.open("https://t.me/kyoujiko", "_blank");
    });
  }

  const tgBtn2 = document.getElementById("tgBtn2");
  if (tgBtn2) {
    tgBtn2.addEventListener("click", () => {
      window.open("https://t.me/kyoujiko", "_blank");
    });
  }

  //rev
  const form = document.getElementById("reviewForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const text = document.getElementById("text").value.trim();

      if (!name || !email || !text) {
        alert("Заполни все поля!");
        return;
      }

      const review = {
        name,
        email,
        text,
        date: new Date().toLocaleDateString(),
      };

      let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
      reviews.push(review);
      localStorage.setItem("reviews", JSON.stringify(reviews));

      alert("Отзыв сохранен!");
      form.reset();
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll(".star");
  let selectedRating = 0;

  stars.forEach((star) => {
    star.addEventListener("mouseover", () => {
      const val = star.getAttribute("data-value");
      highlightStars(val);
    });
    star.addEventListener("mouseleave", () => {
      highlightStars(selectedRating);
    });
    star.addEventListener("click", () => {
      selectedRating = star.getAttribute("data-value");
      highlightStars(selectedRating);
    });
  });

  function highlightStars(count) {
    stars.forEach((s) => {
      s.classList.toggle("selected", s.getAttribute("data-value") <= count);
    });
  }

  const form = document.getElementById("reviewForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const text = document.getElementById("text").value.trim();

      if (!name || !email || !text || selectedRating === 0) {
        alert("Заполни все поля и выбери рейтинг!");
        return;
      }

      const review = {
        name,
        email,
        text,
        rating: selectedRating,
        date: new Date().toLocaleDateString(),
      };

      let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
      reviews.push(review);
      localStorage.setItem("reviews", JSON.stringify(reviews));

      alert("Отзыв сохранен!");
      form.reset();
      selectedRating = 0;
      highlightStars(0);
    });
  }
});
