"use strict";

const darkMode = document.getElementById('profile-pic');
const body = document.body;

darkMode.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

document.addEventListener('DOMContentLoaded', () => {

    const projectsData = [
        {
            title: "Community Note Taking Web Application",
            description: "A website where you can take notes and share them with others in real-time using Firebase."
        },
        {
            title: "Fitness Calendar",
            description: "A full-stack fitness app using React for the front-end and Node.js/Express for the back-end."
        },
        {
            title: "AI Fitness Application",
            description: "An AI-powered fitness app that generates personalized workout plans based on user input."
        }
    ];

    function fetchProjects() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (projectsData) {
                    resolve(projectsData);
                } else {
                    reject("Error: Could not fetch projects.");
                }
            });
        });
    }

    function renderProjects(projects) {
        const gallery = document.querySelector('.project-gallery');
        gallery.innerHTML = ''; 

        projects.forEach(project => {
            const card = document.createElement('div');
            card.setAttribute('class', 'project-card'); // 

            const title = document.createElement('h3');
            title.textContent = project.title; // 

            const description = document.createElement('p');
            description.textContent = project.description;

            const link = document.createElement('a');
            link.textContent = 'View Project';
            link.href = `#`; 
            link.setAttribute('title', `View the ${project.title} project`);

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(link);

            gallery.appendChild(card); // 
        });
    }
    async function loadProjects() {
        try {
            const gallery = document.querySelector('.project-gallery');
            gallery.innerHTML = '<p>Loading projects...</p>';
            const projects = await fetchProjects();
            renderProjects(projects);

        } catch (error) {
            // Handle any errors from the fetch
            const gallery = document.querySelector('.project-gallery');
            gallery.innerHTML = `<p style="color: red;">${error}</p>`;
        }
    }
    loadProjects();
});