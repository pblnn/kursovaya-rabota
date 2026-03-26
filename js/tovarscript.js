document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.4,
    },
  );

  document
    .querySelectorAll(".fade-in, .fade-up, .fade-left, .fade-right")
    .forEach((el) => observer.observe(el));
});

document.getElementById("tgBtn").addEventListener("click", function () {
  window.open("https://t.me/kyoujiko", "_blank");
});
document.getElementById("tgBtn2").addEventListener("click", function () {
  window.open("https://t.me/kyoujiko", "_blank");
});

// slider1
const track = document.getElementById("sliderTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const slides = document.querySelectorAll("#sliderTrack img");
let currentIndex = 0;

function updateSliderPosition() {
  const width = slides[0].clientWidth;
  track.style.transform = `translateX(-${currentIndex * width}px)`;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  updateSliderPosition();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }
  updateSliderPosition();
});

window.addEventListener("resize", updateSliderPosition);

const mainImage = document.getElementById("mainImage");
const thumbsContainer = document.querySelector(".thumbs");
const tabs = document.querySelectorAll(".tab");
const powerItem = document.querySelector(".power");
const productTitle = document.getElementById("nepolniy");
const fullImages = [
  "./img/Subtract.png",
  "./img/6703.970.jpg",
  "./img/lianli.png",
  "./img/seclianli.png",
];

const partialImages = [
  "./img/Subtract.png",
  "./img/6703.970.jpg",
  "./img/lianli.png",
];

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    if (index === 0) {
      updateSlider(fullImages);
      powerItem.style.display = "block";
      productTitle.innerHTML = "Полный комплект для<br />Bitmain Antminer";
    } else {
      updateSlider(partialImages);
      powerItem.style.display = "none";
      productTitle.innerHTML = "Частичный комплект для<br />Bitmain Antminer";
    }
  });
});

// update
function updateSlider(images) {
  thumbsContainer.innerHTML = "";

  images.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.classList.add("thumb");

    if (index === 0) {
      img.classList.add("active");
      mainImage.src = src;
    }

    img.addEventListener("click", () => {
      mainImage.src = src;
      document
        .querySelectorAll(".thumb")
        .forEach((t) => t.classList.remove("active"));
      img.classList.add("active");
    });

    thumbsContainer.appendChild(img);
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    if (index === 0) {
      updateSlider(fullImages);
      powerItem.style.display = "block";
    } else {
      updateSlider(partialImages);
      powerItem.style.display = "none";
    }
  });
});

updateSlider(fullImages);

// rev
const reviewsData = [
  {
    name: "Владислав",
    date: "11.02.2021",
    text: "Отличная система, тихо работает и реально помогает майнить дома.",
  },
  {
    name: "Андрей",
    date: "05.03.2022",
    text: "Очень доволен покупкой, температура сильно снизилась.",
  },
  {
    name: "Максим",
    date: "18.07.2023",
    text: "Поставил дома — теперь вообще нет шума, кайф.",
  },
  {
    name: "Игорь",
    date: "01.11.2022",
    text: "Система топ, окупилась быстро.",
  },
  {
    name: "Денис",
    date: "14.06.2023",
    text: "Хорошее качество и легкая установка.",
  },
  {
    name: "Сергей",
    date: "20.01.2024",
    text: "Работает стабильно, рекомендую.",
  },
];

function getRandomReviews(arr, count) {
  return [...arr].sort(() => 0.5 - Math.random()).slice(0, count);
}

const reviewsTrack = document.getElementById("reviewsTrack");
let currentReview = 0;

const selectedReviews = getRandomReviews(reviewsData, 4);
selectedReviews.forEach((rev) => {
  const div = document.createElement("div");
  div.classList.add("review-card");

  div.innerHTML = `
    <div class="review-top">
      <div>
        <div class="review-name">${rev.name}</div>
        <div class="review-date">${rev.date}</div>
      </div>
      <div>⭐⭐⭐⭐⭐</div>
    </div>
    <div class="review-text">${rev.text}</div>
  `;

  reviewsTrack.appendChild(div);
});

// slider2
const revNext = document.querySelector(".rev-btn.next");
const revPrev = document.querySelector(".rev-btn.prev");

function updateReviews() {
  const width = document.querySelector(".review-card").clientWidth + 20;
  reviewsTrack.style.transform = `translateX(-${currentReview * width}px)`;
}

revNext.addEventListener("click", () => {
  if (currentReview < selectedReviews.length - 2) {
    currentReview++;
    updateReviews();
  }
});

revPrev.addEventListener("click", () => {
  if (currentReview > 0) {
    currentReview--;
    updateReviews();
  }
});

document.getElementById("ToHome").addEventListener("click", function () {
  window.location.href = "index.html";
});
document.getElementById("order").addEventListener("click", function () {
  window.location.href = "form.html";
});
document.getElementById("ToFormRev").addEventListener("click", function () {
  window.location.href = "form.html";
});
document.getElementById("ctabtn").addEventListener("click", function () {
  window.location.href = "form.html";
});
