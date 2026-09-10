const scheduleTabs = [...document.querySelectorAll(".schedule-tab")];
const schedulePanel = document.querySelector("#schedule-panel");
const scheduleList = document.querySelector("#schedule-list");

const classTimes = ["5:30 AM", "9:00 AM", "5:30 PM", "6:30 PM"];

const schedule = {
  monday: classTimes,
  tuesday: classTimes,
  wednesday: classTimes,
  thursday: classTimes,
  friday: classTimes,
  saturday: ["9:00 AM"]
};

function renderSchedule(day) {
  scheduleList.replaceChildren(
    ...schedule[day].map(time => {
      const row = document.createElement("div");
      row.className = "schedule-row";

      const className = document.createElement("span");
      className.className = "schedule-class";
      className.textContent = "WORKOUT OF THE DAY";

      const classTime = document.createElement("span");
      classTime.className = "schedule-time";
      classTime.textContent = time;

      row.append(className, classTime);
      return row;
    })
  );
}

function selectScheduleTab(tab) {
  scheduleTabs.forEach(currentTab => {
    const isSelected = currentTab === tab;
    currentTab.classList.toggle("is-active", isSelected);
    currentTab.active = isSelected;
    currentTab.setAttribute("aria-selected", String(isSelected));
    currentTab.tabIndex = isSelected ? 0 : -1;
  });

  schedulePanel.setAttribute("aria-labelledby", tab.id);
  renderSchedule(tab.dataset.day);
}

scheduleTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectScheduleTab(tab));

  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

    event.preventDefault();
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? scheduleTabs.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : -1) + scheduleTabs.length) % scheduleTabs.length;

    scheduleTabs[nextIndex].focus();
    selectScheduleTab(scheduleTabs[nextIndex]);
  });
});

renderSchedule("monday");