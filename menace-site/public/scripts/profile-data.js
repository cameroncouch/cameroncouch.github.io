async function loadProfileFiles(manifestPath) {
  const manifestResponse = await fetch(manifestPath);
  if (!manifestResponse.ok) throw new Error(`Unable to load ${manifestPath}`);

  const profilePaths = await manifestResponse.json();
  return Promise.all(profilePaths.map(async profilePath => {
    const response = await fetch(`data/${profilePath}`);
    if (!response.ok) throw new Error(`Unable to load data/${profilePath}`);
    return response.json();
  }));
}

function renderCoachProfiles(profiles) {
  const track = document.querySelector("#coach-track");
  track.replaceChildren(...profiles.map(profile => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.dataset.coach = profile.name;
    slide.dataset.title = profile.title;
    slide.dataset.bio = JSON.stringify(profile.bio);

    const image = document.createElement("img");
    image.src = profile.image;
    image.alt = profile.alt || `Coach ${profile.name}`;
    slide.append(image);
    return slide;
  }));
}

function renderMemberProfiles(profiles) {
  const track = document.querySelector("#member-track");
  track.replaceChildren(...profiles.map(profile => {
    const slide = document.createElement("article");
    slide.className = "member-slide";

    const image = document.createElement("img");
    image.src = profile.image;
    image.alt = profile.alt || `Member spotlight: ${profile.name}`;

    const content = document.createElement("div");
    content.className = "member-slide-content";
    content.innerHTML = `
      <p class="member-quote"></p>
      <h3 class="member-name"></h3>
      <p class="member-favorite"></p>
    `;
    content.querySelector(".member-quote").textContent = profile.quote;
    content.querySelector(".member-name").textContent = profile.name;
    content.querySelector(".member-favorite").textContent = `Favorite workout: ${profile.favoriteWorkout}`;
    slide.append(image, content);
    return slide;
  }));
}

Promise.all([
  loadProfileFiles("data/coaches.json"),
  loadProfileFiles("data/members.json")
]).then(([coaches, members]) => {
  renderCoachProfiles(coaches);
  renderMemberProfiles(members);
  window.initCoachCarousel();
  window.initMemberCarousel();
}).catch(error => {
  console.error("Unable to load profile data.", error);
});