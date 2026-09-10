window.initMemberCarousel = function initMemberCarousel() {
  const memberCarousel = document.querySelector("#member-carousel");
  const memberTrack = memberCarousel.querySelector(".member-track");
  const memberSlides = [...memberCarousel.querySelectorAll(".member-slide")];
  const memberPrevious = memberCarousel.querySelector(".member-prev");
  const memberNext = memberCarousel.querySelector(".member-next");
  if (!memberSlides.length) return;
  let memberIndex = 0;
  let memberTimer;

  function visibleMemberCount() {
    return Math.max(1, Math.round(memberTrack.clientWidth / memberSlides[0].offsetWidth));
  }

  function updateMemberControls() {
    const lastIndex = Math.max(0, memberSlides.length - visibleMemberCount());
    memberPrevious.hidden = memberIndex === 0;
    memberNext.hidden = memberIndex >= lastIndex;
  }

  function moveToMember(index, behavior = "smooth") {
    const lastIndex = Math.max(0, memberSlides.length - visibleMemberCount());
    memberIndex = Math.min(Math.max(index, 0), lastIndex);
    memberTrack.scrollTo({
      left: memberSlides[memberIndex].offsetLeft - memberTrack.offsetLeft,
      behavior
    });
    updateMemberControls();
  }

  function stopMemberRotation() {
    window.clearInterval(memberTimer);
  }

  function startMemberRotation() {
    stopMemberRotation();
    memberTimer = window.setInterval(() => {
      const lastIndex = Math.max(0, memberSlides.length - visibleMemberCount());
      moveToMember(memberIndex >= lastIndex ? 0 : memberIndex + 1);
    }, 5000);
  }

  memberPrevious.addEventListener("click", () => moveToMember(memberIndex - 1));
  memberNext.addEventListener("click", () => moveToMember(memberIndex + 1));
  memberTrack.addEventListener("scroll", () => {
    const closestSlide = memberSlides.reduce((closest, slide, index) => {
      const distance = Math.abs(slide.offsetLeft - memberTrack.offsetLeft - memberTrack.scrollLeft);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Infinity });
    memberIndex = closestSlide.index;
    updateMemberControls();
  });

  memberCarousel.addEventListener("mouseenter", stopMemberRotation);
  memberCarousel.addEventListener("mouseleave", startMemberRotation);
  memberCarousel.addEventListener("focusin", stopMemberRotation);
  memberCarousel.addEventListener("focusout", event => {
    if (!memberCarousel.contains(event.relatedTarget)) startMemberRotation();
  });
  window.addEventListener("resize", () => moveToMember(memberIndex, "auto"));

  updateMemberControls();
  startMemberRotation();
};