"use strict";

const darkMode = document.getElementById('profile-pic');
const body = document.body;

darkMode.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

// --- Dynamic Project Loading ---

// Run this code only after the HTML page is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // 1. Define our project data (as an array of objects)
    const projectsData = [
        {
            title: "Note Taking Application",
            description: "This very website! Built with HTML, CSS, and dynamic JavaScript."
        },
        {
            title: "AI Fitness Application",
            description: "A full-stack fitness app using React for the front-end and Node.js/Express for the back-end."
        },
        {
            title: "Data Dashboard",
            description: "A front-end for a data API, built using Angular (Project 4!)."
        }
    ];

    // 2. A function to "fetch" data (simulated with a Promise)
    function fetchProjects() {
        return new Promise((resolve, reject) => {
            // Simulate a 1-second network delay
            setTimeout(() => {
                // In a real app, a 'reject' could happen if the server is down
                if (projectsData) {
                    resolve(projectsData);
                } else {
                    reject("Error: Could not fetch projects.");
                }
            });
        });
    }

    // 3. A function to render the projects to the DOM
    function renderProjects(projects) {
        const gallery = document.querySelector('.project-gallery');
        gallery.innerHTML = ''; // Clear any existing content

        projects.forEach(project => {
            // Create the card element
            const card = document.createElement('div');
            card.setAttribute('class', 'project-card'); // 

            // Create the title
            const title = document.createElement('h3');
            title.textContent = project.title; // 

            // Create the description
            const description = document.createElement('p');
            description.textContent = project.description;

            // Use a Template Literal to add a link
            const link = document.createElement('a');
            link.textContent = 'View Project';
            link.href = `#`; // Placeholder link
            link.setAttribute('title', `View the ${project.title} project`);

            // Add title, description, and link to the card
            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(link);

            // Add the card to the gallery
            gallery.appendChild(card); // 
        });
    }

    // 4. The main "async" function to run our logic
    async function loadProjects() {
        try {
            // Show a loading message
            const gallery = document.querySelector('.project-gallery');
            gallery.innerHTML = '<p>Loading projects...</p>';

            // Wait for the "network request" to complete
            const projects = await fetchProjects();

            // Once data is here, render it
            renderProjects(projects);

        } catch (error) {
            // Handle any errors from the fetch
            const gallery = document.querySelector('.project-gallery');
            gallery.innerHTML = `<p style="color: red;">${error}</p>`;
        }
    }

    // 5. Call the main function
    loadProjects();
});