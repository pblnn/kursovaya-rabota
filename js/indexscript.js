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
document.getElementById("podBtn").addEventListener("click", function () {
  window.location.href = "tovar.html";
});

document.getElementById("podrob1").addEventListener("click", function () {
  window.location.href = "tovar.html";
});
document.getElementById("podrob2").addEventListener("click", function () {
  window.location.href = "tovar.html";
});
document.getElementById("podrob3").addEventListener("click", function () {
  window.location.href = "tovar.html";
});
document.getElementById("ToForm").addEventListener("click", function () {
  window.location.href = "form.html";
});
