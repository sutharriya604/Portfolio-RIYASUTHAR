// Central source of truth for Projects.jsx and ProjectDetails.jsx.
// Add a new project by appending an object here — no page code needs to change.
import storemarketImage from "../assets/projects/storemarket.png";
import yourDentistImage from "../assets/projects/your-dentist.png";
import weatherImage from "../assets/projects/weather.png";
import reflixImage from "../assets/projects/reflix.png";
import pokemonImage from "../assets/projects/pokemon-image.png";


export const projects = [
  {
    id: "storemarket",
    number: "01",
    name: "StoreMarket",
    category: "E-Commerce Web Application",
    image: storemarketImage,
    description:
      "StoreMarket is a MERN-based e-commerce web application where users can browse products and shop online, while administrators can manage products through an admin panel.",
    features: [
      "Product listing",
      "Shopping interface",
      "Admin panel",
      "Product management",
      "Responsive design",
      "MERN architecture",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "CSS"],
    tags: ["React", "MERN", "JavaScript"],
    featured: true,
    github: "https://github.com/https://github.com/sutharriya604/StoreMarket",
    live: "#",
  },
  {
    id: "your-dentist",
    number: "02",
    name: "Your Dentist",
    category: "Healthcare / Dental Clinic Website",
    image: yourDentistImage,
    description:
      "A professional dental clinic website designed to provide information about dental services, doctor details and allow users to make appointment enquiries.",
    features: [
      "Responsive UI",
      "Services",
      "Doctor profile",
      "Appointment form",
      "WhatsApp integration",
      "Email / contact integration",
      "Clinic information",
    ],
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "APIs"],
    tags: ["React", "JavaScript", "API"],
    featured: true,
    github: "https://github.com/sutharriya604/dental-clinic",
    live: "https://dental-clinic-two-sigma.vercel.app",
  },
  {
    id: "weather-forecast",
    number: "03",
    name: "Weather Forecast",
    category: "API Based Application",
    image: weatherImage,
    description:
      "A responsive weather application that fetches real-time weather information using an external weather API.",
    features: [
      "Real-time weather",
      "API integration",
      "Dynamic data",
      "Responsive interface",
    ],
    technologies: ["React.js", "JavaScript", "REST API", "CSS"],
    tags: ["React", "JavaScript", "API"],
    featured: false,
    github: "https://github.com/sutharriya604/WeatherForecastApp",
    live: "https://weather-forecast-app-five-psi.vercel.app/",
  },
  {
    id: "reflix",
    number: "04",
    name: "Reflix",
    category: "Movie Information Application",
    image: reflixImage,
    description:
      "reflix is a movie information web application that fetches movie data from an API and displays movie details through an interactive interface.",
    features: [
      "Movie API",
      "Dynamic movie information",
      "Firebase Authentication",
      "Contact form",
      "Firestore",
      "Responsive UI",
    ],
    technologies: ["React.js", "JavaScript", "Firebase", "Firestore", "REST API"],
    tags: ["React", "JavaScript", "API", "Firebase"],
    featured: false,
    github: "https://github.com/sutharriya604/Reflix-Movie",
    live: "#",
  },
  {
  id: "pokemon",
  number: "05",
  name: "Pokémon Explorer",
  category: "API Based Web Application",
  image: pokemonImage,
  description:
    "Pokémon Explorer is an interactive web application that integrates the Pokémon API to fetch and display Pokémon data in dynamic cards. Users can search for specific Pokémon and filter the displayed cards through a simple and responsive interface.",
  features: [
    "Pokémon API Integration",
    "Dynamic Pokémon Cards",
    "Search Functionality",
    "Real-time Card Filtering",
    "API Data Fetching",
    "Responsive UI",
  ],
  technologies: [
    "React.js",
    "JavaScript",
    "REST API",
    "CSS"
  ],
  tags: ["React", "JavaScript", "API"],
  featured: false,
  github: "https://github.com/sutharriya604/Pokemon-Card",
  live: "#",
},
];

export const getProjectById = (id) => projects.find((p) => p.id === id);
export const featuredProjects = projects.filter((p) => p.featured);
export const filterTags = ["All", "React", "MERN", "JavaScript", "API", "Firebase"];
