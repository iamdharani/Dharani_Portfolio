import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "SmartCart",
    description: "An e-commerce application offering smooth, flexible cart and checkout functionality.",
    image: "/projects/project1.png",
    tags: ["React.js", "MERN", "MongoDB Atlas"],
    demoUrl: "https://e-commerce-smart-cart.vercel.app",
    githubUrl: "https://github.com/iamdharani/E-Commerce-Smart-Cart",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "A modern React portfolio styled with Tailwind CSS and powered by Vite for fast performance.",
    image: "/projects/project2.png",
    tags: ["Tailwind CSS", "React", "Vite"],
    demoUrl: "https://dharani-portfolio-chi.vercel.app",
    githubUrl: "https://github.com/iamdharani/Dharani_Portfolio",
  },
  {
    id: 3,
    title: "Food Order App",
    description:
      "A sleek Figma-designed food order app with clean layouts, refined prototyping and user-friendly navigation.",
    image: "/projects/project3.png",
    tags: ["UI/UX Design", "Figma", "Prototyping"],
    demoUrl: "https://www.figma.com/proto/x28jnYYTJjjf5dAAkJuKbL/Food-Order-App?node-id=64-166&t=16wibvBzRcty4qr0-1&starting-point-node-id=56%3A112",
    githubUrl: "https://github.com/iamdharani/Food-Order-App",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          <span className="text-primary/100">Featured  Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover 
           border-2 border-pink-600 transition-all duration-300 hover:shadow-lg"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">
                  < span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
                    {project.title}
                  </span>
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/iamdharani"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
