import cub3dImg from "@/public/projects/cub3d.png"
import transImg from "@/public/projects/transImg.webp"
import dockerImg from "@/public/projects/dockerImg.png"
import ircImg from "@/public/projects/ircImg.png"
import pushImg from "@/public/projects/pushImg.png"
import netImg from "@/public/projects/netImg.jpg"
import philoImg from "@/public/projects/philoImg.png"
import shellImg from "@/public/projects/shellImg.png"

export const projectsCardDetails = [
    {
        title: "Ping!", 
        category: "React.js | Team Work",
        description: "For this project, I am working with four other teammates to develop a Ping Pong contest website, where I am specifically handling the FrontEnd aspect.",
        image: transImg,
        top: "top-0",
        link: "https://github.com/abel-all/ft_transcendence",
    },
    {
        title: "DockerSphere", 
        category: "Docker",
        description: "This project enhanced my skills in Docker containerization by creating custom Dockerfiles and orchestrating multi-container setups using Docker Compose.",
        image: dockerImg,
        top: "top-0",
        link: "https://github.com/abel-all/Inception",
    },
    {
        title: "IRCaster", 
        category: "C++ | Socket",
        description: "Collaborated with a teammate to develop IRCaster, a custom-built IRC server implementing core features like real-time messaging, private channels, and user authentication.",
        image: ircImg,
        top: "top-0",
        link: "https://github.com/y-chahbi/IRC",
    },
    {
        title: "ShellCraft", 
        category: "C | Bach",
        description: "Developed , with team of 2, a simple shell.",
        image: shellImg,
        top: "top-0",
        link: "https://github.com/abel-all/ShellCraft",
    },
    {
        title: "StackSort", 
        category: "C | Data Structures & Algorithms",
        description: "Developed an optimized sorting algorithm for arranging integers in ascending order on two stacks using a minimal set of predefined operations, focusing on algorithmic complexity and performance.",
        image: pushImg,
        top: "top-0",
        link: "https://github.com/abel-all/StackSort",
    },
    {
        title: "Cub3d", 
        category: "C | Raycasting",
        description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.",
        image: cub3dImg,
        top: "top-0",
        link: "https://github.com/abel-all/cub3D",
    },
    {
        title: "NetPractice", 
        category: "Network | system administration",
        description: "The Netpractice project is a general practical exercise to discover networking. I configure a small-scale networks and understand how TCP/IP addressing works. ",
        image: netImg,
        top: "top-0",
        link: "https://github.com/abel-all/NetPractice",
    },
    {
        title: "Philosophers", 
        category: "C | mutex & semaphores",
        description: "I lean a lot about concurrent programming, focusing on multithreading and multiprocessing, by build a program that solve the famous problem in computer science “The Dining Philosophers Problem”.",
        image: philoImg,
        top: "top-0",
        link: "https://github.com/abel-all/Philosophers",
    },
]