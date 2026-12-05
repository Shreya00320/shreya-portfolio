console.log("script.js loaded");

const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const projectsGrid = document.querySelector("#projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

const projects = [
  {
    title: "Blood Donation Mobile Application",
    description:
      "Mobile app with a Firebase backend for donor matching, eligibility screening, and real-time emergency blood requests.",
    tags: ["Flutter", "Kotlin / Java", "Firebase", "Android Studio"],
    link: "#",
  },
  {
    title: "College Clubs Community",
    description:
      "Full-stack MERN portal featuring JWT authentication, role-based access control, club discovery, and event listings.",
    tags: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
    link: "#",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Responsive single-page portfolio built from scratch using semantic HTML5, mobile-first CSS3, and vanilla JavaScript.",
    tags: ["HTML/CSS", "JavaScript", "Responsive"],
    link: "#",
  },
];

// toggle mobile nav menu
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
  const isOpen = navbar.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// close mobile menu when a nav link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function renderProjects(projectList) {
  projectsGrid.innerHTML = "";

  if (projectList.length === 0) {
    projectsGrid.innerHTML = '<p class="empty-projects">No projects found for this category.</p>';
    return;
  }

  const cardsHtml = projectList
    .map((project) => {
      const tagsHtml = project.tags
        .map((tag) => `<li class="badge">${tag}</li>`)
        .join("");

      return `
        <article class="project-card">
          <div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <ul class="card-tags" aria-label="Technologies used">
              ${tagsHtml}
            </ul>
          </div>
          <a href="${project.link}" class="project-link">View Project &rarr;</a>
        </article>
      `;
    })
    .join("");

  projectsGrid.innerHTML = cardsHtml;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTag = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filteredProjects =
      selectedTag === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(selectedTag));

    renderProjects(filteredProjects);
  });
});

renderProjects(projects);
