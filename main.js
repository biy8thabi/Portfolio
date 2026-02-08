const toggleBtn = document.getElementById("theme-toggle");

const currentTheme = localStorage.getItem("theme");
if (currentTheme){
    document.documentElement.setAttribute("data-theme", currentTheme);
}

toggleBtn.addEventListener("click", () => {
    const theme = document.documentElement.getAttribute("data-theme");
    const newTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
});

const projects = [
    {
        title: "Porfolio Website",
        description: "A personal portfolio website built with HTML, CSS, and JavaScript.",
        tech: "HTML, CSS, JavaScript",
        live: "#",
        github: "#"

    },
    {
        title: "Task Manager App",
        description: "A simple task tracking app with CRUD functionality.",
        tech: "Javascript",
        live: "#",
        github: "#"
    },
    {
        title: "Study Helper Tool",
        description: "A tool to help students practice concepts interactively.",
        tech: "Javascript",
        live: "#",
        github: "#"    
    },

];

const projectContainer = document.getElementById("projects-container");

projects.forEach(project => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");
 
projectCard.innerHTML = `
<h3>${project.title}</h3>
<p>${project.description}</p>
<small><strong>Tech:</strong> ${project.tech}</small>
 <div class="project-links">
    <a href="${project.live}" target="_blank" rel="noopener noreferrer">
      Live Demo
    </a>
    <a href="${project.github}" target="_blank" rel="noopener noreferrer">
      GitHub
    </a>
  </div>
`;

projectContainer.appendChild(projectCard);  
});