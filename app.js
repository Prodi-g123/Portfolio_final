const {createApp, ref} = Vue;

createApp({
    setup(){
        //1. This is our reactive state
        //It replaces the "is menu open or closed" boolean.
        const isMenuOpen = ref(false);

        //2. This is the function that toggles the state
        function toggleMenu(){
            isMenuOpen.value = !isMenuOpen.value;
        }

        function scrollTo(sectionId){
            const element = document.getElementById(sectionId);
            if(element) {
                element.scrollIntoView({ behavior: 'smooth'});
            }
        }

        //projects information object
        const projects = ref([
            {
                title: "Architect Business Site",
                description: "A custom informational website built to promote a local architecture business that ultimately did not launch.",
                tech: "Built with HTML, CSS, JavaScript",
                liveDemo: "#",
                githubLink: "https://github.com/Prodi-g123/modular"
            },
            {
                title: "Typewriter Effect Component",
                description: "A custom, interactive typing animation built from scratch to practice DOM manipulation and timing functions.",
                tech: "Built with HTML, CSS, JavaScript",
                liveDemo: "#",
                githubLink: "https://github.com/Prodi-g123/TypeWritter"
            },
            {
                title: "CRUD API",
                description: "A backend API implementing Create, Read, Update, and Delete operations to understand server-side data flow.",
                tech: "Built with HTML, CSS, JavaScript, Node.js, Express",
                liveDemo: "#",
                githubLink: "https://github.com/Prodi-g123/Node.js-CRUD"
            },
            {
                title: "UI/UX Design Experiments",
                description: "A playground site used to test various modern CSS design styles (including neobrutalism).",
                tech: "Built with HTML, CSS, JavaScript",
                liveDemo: "#",
                githubLink: "#"
            }
        ]);

        //3. We return these so the HTML can use them
        return {
            isMenuOpen,
            projects,
            scrollTo,
            toggleMenu
        };
    }
}).mount('#app');