const navLinks = document.querySelectorAll(".site-nav-links a");

const sections = document.querySelectorAll(".section h2[id]");

function updateNavigation(){
    let current = "";

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top <= 120){
            current = section.id;
        }
    });

    if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1){
        currrent = "certifications";
    }

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
}

window.addEventListener("scroll", updateNavigation);
window.addEventListener("resize", updateNavigation);

updateNavigation()