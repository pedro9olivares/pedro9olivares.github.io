document.querySelectorAll(".course-year .work-entry > h4").forEach((heading, index) => {
  const cohortList = heading.nextElementSibling;

  if (!cohortList?.matches(".cohort-list")) {
    return;
  }

  const toggle = document.createElement("button");
  toggle.className = "course-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");

  if (!cohortList.id) {
    cohortList.id = `course-cohorts-${index + 1}`;
  }

  toggle.setAttribute("aria-controls", cohortList.id);

  while (heading.firstChild) {
    toggle.append(heading.firstChild);
  }

  heading.append(toggle);
  cohortList.hidden = true;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(expanded));
    cohortList.hidden = !expanded;
  });
});
