window.initCoachCarousel = function initCoachCarousel() {
  const track = document.querySelector("#coach-track");
  const slides = [...track.querySelectorAll(".slide")];
  const prev = document.querySelector("#coaches .carousel-btn.prev");
  const next = document.querySelector("#coaches .carousel-btn.next");
  const coachName = document.querySelector("#coach-name");
  const coachTitle = document.querySelector("#coach-title");
  const coachBio = document.querySelector("#coach-bio");

  function updateCoach() {
    const currentIndex = Math.round(
      track.scrollLeft / track.clientWidth
    );

    prev.hidden = currentIndex <= 0;
    next.hidden = currentIndex >= slides.length - 1;

    const currentSlide = slides[currentIndex];

    if (!currentSlide) return;

    coachName.textContent = currentSlide.dataset.coach;
    coachTitle.textContent = currentSlide.dataset.title;
    coachBio.replaceChildren(
      ...JSON.parse(currentSlide.dataset.bio).map(paragraph => {
        const element = document.createElement("p");
        element.textContent = paragraph;
        return element;
      })
    );
  }

  next.addEventListener("click", () => {
    track.scrollBy({
      left: track.clientWidth,
      behavior: "smooth"
    });
  });

  prev.addEventListener("click", () => {
    track.scrollBy({
      left: -track.clientWidth,
      behavior: "smooth"
    });
  });

  track.addEventListener("scroll", updateCoach);

  updateCoach();
};