document.addEventListener("DOMContentLoaded", () => {
  const projectItems = document.querySelectorAll(".project-item");
  const dynamicHeading = document.querySelector(".dynamic-heading");

  const subCategories = document.querySelectorAll(".project-list-item.sub-category");
  const mainCategories = document.querySelectorAll(".project-list-item.main-category");

  // Show first main category's sublist by default
  const firstMain = document.querySelector(".main-category");
  const firstSub = firstMain.querySelector(".sub-category-list");
  firstSub.classList.add("expanded");

  const firstSubItem = firstSub.querySelector(".sub-category");
  firstSubItem.classList.add("active");

  const firstProject = document.getElementById(firstSubItem.dataset.projectId);
  dynamicHeading.textContent = firstProject.querySelector(".project-subheading").textContent;

  // Scroll to project on sub-category click
  subCategories.forEach((item) => {
    item.addEventListener("click", () => {
      subCategories.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");

      const projectId = item.dataset.projectId;
      const projectElement = document.getElementById(projectId);
      if (projectElement) {
        projectElement.scrollIntoView({ behavior: "smooth", block: "start" });
        dynamicHeading.textContent = projectElement.querySelector(".project-subheading").textContent;
      }
    });
  });

  // Toggle sublist on main-category click
  mainCategories.forEach((category) => {
    category.addEventListener("click", () => {
      document.querySelectorAll(".sub-category-list").forEach((list) => list.classList.remove("expanded"));
      const sublist = category.querySelector(".sub-category-list");
      if (sublist) sublist.classList.add("expanded");
    });
  });

  // Intersection Observer for dynamic highlight and expand/collapse
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentSubheading = entry.target.querySelector(".project-subheading").textContent;
          dynamicHeading.textContent = currentSubheading;

          subCategories.forEach((item) => {
            const id = item.dataset.projectId;
            const target = document.getElementById(id);
            if (target && target.querySelector(".project-subheading").textContent === currentSubheading) {
              item.classList.add("active");

              // Expand the relevant main-category sublist
              const parentUl = item.closest(".sub-category-list");
              document.querySelectorAll(".sub-category-list").forEach((ul) => {
                if (ul !== parentUl) ul.classList.remove("expanded");
              });
              if (parentUl) parentUl.classList.add("expanded");
            } else {
              item.classList.remove("active");
            }
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  projectItems.forEach((item) => observer.observe(item));
});






// humburger
function toggleNavbar() {
  const menu = document.querySelector(".menu");
  const hamburger = document.querySelector(".hamburger");
  menu.classList.toggle("show");
  hamburger.classList.toggle("active");
}
