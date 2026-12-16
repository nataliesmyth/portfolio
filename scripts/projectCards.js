// const techArr = ["TECH", "TECH", "TECH", "TECH"];
const projects = [
    { title: "Space Force", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png",
      tech: "TECH TECH TECH TECH" },
    { title: "Project 2", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png", 
      tech: "./images/icon-export-link"},
    { title: "Project 3", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png" },
    { title: "Project 4", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png" },
    { title: "Project 5", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png",
      tech: "./images/icon-export-link"},  
    { title: "Project 6", 
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa dicta recusandae, voluptatum maxime tenetur nostrum officiis natus dolorum, nihil, aut ea distinctio mollitia voluptas. Repudiandae excepturi eos eum earum labore!", 
      image: "./images/icon-github.png" },
];

function createCard(project) {
    const card = document.createElement('div');
    card.className = 'card';
    
    const title = document.createElement('h2');
    title.innerText = project.title;
    
    const description = document.createElement('p');
    description.innerText = project.description;
    
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.title;


    const tech = document.createElement('div');
    tech.innerText = project.tech;

    // for (let i = 0; i < techArr.length -1; i++)
    card.appendChild(title);
    card.appendChild(img);
    card.appendChild(description);
    card.appendChild(tech);
    
    return card;
}

const container = document.getElementById('projects');
projects.forEach(project => {
    const card = createCard(project);
    container.appendChild(card);
});
