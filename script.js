const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const themeToggle = document.querySelector("#theme-toggle");
const projectsGrid = document.querySelector("#projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const reposGrid = document.querySelector("#repos-grid");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");

const GITHUB_USERNAME = "Shreya00320";
const REPOS_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

let allRepos = [];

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
    link: "https://github.com/Shreya00320/shreya-portfolio",
  },
];

// theme toggle with localStorage
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

// toggle mobile nav menu
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
  const isOpen = navbar.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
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

      const isExternal = project.link.startsWith("http");
      const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";

      return `
        <article class="project-card">
          <div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <ul class="card-tags" aria-label="Technologies used">
              ${tagsHtml}
            </ul>
          </div>
          <a href="${project.link}" class="project-link"${targetAttrs}>View Project &rarr;</a>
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

function populateLanguageFilter(repos) {
  const languages = [...new Set(repos.map((repo) => repo.language).filter(Boolean))].sort();

  languageFilter.innerHTML = '<option value="All">All Languages</option>';
  languages.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    languageFilter.appendChild(option);
  });
}

function renderRepos(repoList) {
  reposGrid.innerHTML = "";

  if (repoList.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-projects";
    emptyMsg.textContent = "No repositories found for this selection.";
    reposGrid.appendChild(emptyMsg);
    return;
  }

  repoList.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const topDiv = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = repo.name;

    const desc = document.createElement("p");
    desc.textContent = repo.description || "No description yet";

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    const langBadge = document.createElement("span");
    langBadge.className = "badge";
    langBadge.textContent = repo.language || "Not specified";

    const stars = document.createElement("span");
    stars.className = "repo-stars";
    stars.textContent = `\u2605 ${repo.stargazers_count}`;

    meta.appendChild(langBadge);
    meta.appendChild(stars);

    topDiv.appendChild(title);
    topDiv.appendChild(desc);
    topDiv.appendChild(meta);

    const cardFooter = document.createElement("div");
    cardFooter.className = "repo-card-footer";

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View on GitHub \u2192";

    const updated = document.createElement("span");
    updated.className = "repo-updated";
    const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    updated.textContent = `Updated ${updatedDate}`;

    cardFooter.appendChild(link);
    cardFooter.appendChild(updated);

    card.appendChild(topDiv);
    card.appendChild(cardFooter);
    reposGrid.appendChild(card);
  });
}

async function loadRepos() {
  reposStatus.textContent = "Loading...";
  reposStatus.classList.remove("is-hidden", "is-error");

  try {
    const response = await fetch(REPOS_API_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repos = await response.json();
    const visibleRepos = repos.filter((repo) => !repo.name.toLowerCase().includes("lab"));
    visibleRepos.sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

    allRepos = visibleRepos;
    reposStatus.classList.add("is-hidden");
    populateLanguageFilter(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    reposStatus.textContent = "Unable to load GitHub repositories right now.";
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "retry-btn";
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", loadRepos);
    reposStatus.appendChild(retryBtn);

    reposStatus.classList.remove("is-hidden");
    reposStatus.classList.add("is-error");
    reposGrid.innerHTML = "";
  }
}

languageFilter.addEventListener("change", () => {
  const selectedLang = languageFilter.value;
  const filteredRepos =
    selectedLang === "All"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selectedLang);
  renderRepos(filteredRepos);
});

renderProjects(projects);
loadRepos();
