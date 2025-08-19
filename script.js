fetch("data.json")
.then(response => response.json())
.then(data => {
// Skills
const skillsList = document.getElementById("skills-list");
data.skills.forEach(skill => {
const li = document.createElement("li");
li.textContent = skill;
skillsList.appendChild(li);
});


// Projects
const projectsContainer = document.getElementById("projects-container");
data.projects.forEach(project => {
const card = document.createElement("div");
card.classList.add("project-card");
card.innerHTML = `
<h3>${project.title}</h3>
<p>${project.description}</p>
${project.github ? `<a href="${project.github}" target="_blank">View Project on GitHub</a>` : `<span style='color: gray;'>Coming Soon</span>`}
`;
projectsContainer.appendChild(card);
});
});