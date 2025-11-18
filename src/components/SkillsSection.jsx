// import { useState } from "react";
// import { cn } from "@/lib/utils";

// const skills = [
//   // Frontend
//   { name: "HTML/CSS", level: 95, category: "frontend" },
//   { name: "JavaScript", level: 90, category: "frontend" },
//   { name: "React", level: 90, category: "frontend" },
//   { name: "Tailwind CSS", level: 90, category: "frontend" },

//   // Backend
//   { name: "Java", level: 85, category: "backend" },
//   { name: "Node.js", level: 80, category: "backend" },
//   { name: "REST APIs", level: 80, category: "backend" },
//   { name: "Spring Boot (Basics)", level: 70, category: "backend" },
//   { name: "MongoDB Atlas", level: 70, category: "backend" },
//   { name: "MySQL", level: 75, category: "backend" },

//   // Tools
//   { name: "Git & GitHub", level: 90, category: "tools" },
//   { name: "Postman", level: 85, category: "tools" },
//   { name: "Docker", level: 70, category: "tools" },
//   { name: "Vercel", level: 85, category: "tools" },
//   { name: "Render", level: 85, category: "tools" },
//   { name: "Figma", level: 85, category: "tools" },

//   // Technical Strengths
//   { name: "DSA", level: 75, category: "technical strengths" },
//   { name: "OOP", level: 85, category: "technical strengths" },
//   { name: "AWS", level: 75, category: "technical strengths" },
//   { name: "SDLC", level: 85, category: "technical strengths" },
  
// ];

// const categories = ["frontend", "backend", "tools", "technical strengths"];

// export const SkillsSection = () => {
//   const [activeCategory, setActiveCategory] = useState("all");

//   const filteredSkills = skills.filter(
//     (skill) => activeCategory === "all" || skill.category === activeCategory
//   );
//   return (
//     <section id="skills" className="py-24 px-4 relative bg-secondary/30">
//       <div className="container mx-auto max-w-5xl">
//         <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
//           My <span className="text-primary"> Skills</span>
//         </h2>

//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {categories.map((category, key) => (
//             <button
//               key={key}
//               onClick={() => setActiveCategory(category)}
//               className={cn(
//                 "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
//                 activeCategory === category
//                   ? "bg-primary text-primary-foreground"
//                   : "bg-secondary/70 text-forefround hover:bd-secondary"
//               )}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredSkills.map((skill, key) => (
//             <div
//               key={key}
//               className="bg-card p-6 rounded-lg shadow-xs card-hover"
//             >
//               <div className="text-left mb-4">
//                 <h3 className="font-semibold text-lg"> {skill.name}</h3>
//               </div>
//               <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
//                 <div
//                   className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
//                   style={{ width: skill.level + "%" }}
//                 />
//               </div>

//               <div className="text-right mt-1">
//                 <span className="text-sm text-muted-foreground">
//                   {skill.level}%
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };





// import { useState } from "react";
// import { cn } from "@/lib/utils";

// const skills = [
//   // Frontend
//   { name: "HTML/CSS", level: 95, category: "frontend" },
//   { name: "JavaScript", level: 90, category: "frontend" },
//   { name: "React", level: 90, category: "frontend" },
//   { name: "Tailwind CSS", level: 90, category: "frontend" },

//   // Backend
//   { name: "Java", level: 85, category: "backend" },
//   { name: "Node.js", level: 80, category: "backend" },
//   { name: "REST APIs", level: 80, category: "backend" },
//   { name: "Spring Boot (Basics)", level: 70, category: "backend" },
//   { name: "MongoDB Atlas", level: 70, category: "backend" },
//   { name: "MySQL", level: 75, category: "backend" },

//   // Tools
//   { name: "Git & GitHub", level: 90, category: "tools" },
//   { name: "Postman", level: 85, category: "tools" },
//   { name: "Docker", level: 70, category: "tools" },
//   { name: "Vercel", level: 85, category: "tools" },
//   { name: "Render", level: 85, category: "tools" },
//   { name: "Figma", level: 85, category: "tools" },

//   // Technical Strengths
//   { name: "DSA", level: 75, category: "technical strengths" },
//   { name: "OOP", level: 85, category: "technical strengths" },
//   { name: "AWS", level: 75, category: "technical strengths" },
//   { name: "SDLC", level: 85, category: "technical strengths" },
// ];

// const categories = ["frontend", "backend", "tools", "technical strengths"];

// export const SkillsSection = () => {
//   const [activeCategory, setActiveCategory] = useState("all");

//   const filteredSkills = skills.filter(
//     (skill) => activeCategory === "all" || skill.category === activeCategory
//   );

//   return (
//     <section id="skills" className="py-24 px-4 relative bg-secondary/30">
//       <div className="container mx-auto max-w-5xl">
//         <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
//           My <span className="text-primary"> Skills</span>
//         </h2>

//         {/* Category Buttons */}
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {categories.map((category, key) => (
//             <button
//               key={key}
//               onClick={() => setActiveCategory(category)}
//               className={cn(
//                 "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
//                 activeCategory === category
//                   ? "bg-primary text-primary-foreground"
//                   : "bg-secondary/70 text-foreground hover:bg-secondary/90"
//               )}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Skills Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredSkills.map((skill, key) => (
//             <div
//               key={key}
//               className="p-6 rounded-lg shadow-xs card-hover relative overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg 
//                          bg-card hover:bg-gradient-to-r hover:from-primary hover:to-pink-500"
//             >
//               {/* Skill Content */}
//               <div className="relative z-10 text-left mb-4">
//                 <h3 className="font-semibold text-lg text-foreground">{skill.name}</h3>
//               </div>

//               {/* Progress Bar */}
//               <div className="relative z-10 w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
//                 <div
//                   className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
//                   style={{ width: skill.level + "%" }}
//                 />
//               </div>

//               {/* Skill Level */}
//               <div className="relative z-10 text-right mt-1">
//                 <span className="text-sm text-muted-foreground">{skill.level}%</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };




import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },

  // Backend
  { name: "Java", level: 85, category: "backend" },
  { name: "Node.js", level: 80, category: "backend" },
  { name: "REST APIs", level: 80, category: "backend" },
  { name: "Spring Boot (Basics)", level: 70, category: "backend" },
  { name: "MongoDB Atlas", level: 70, category: "backend" },
  { name: "MySQL", level: 75, category: "backend" },

  // Tools
  { name: "Git & GitHub", level: 90, category: "tools" },
  { name: "Postman", level: 85, category: "tools" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Vercel", level: 85, category: "tools" },
  { name: "Render", level: 85, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },

  // Technical Strengths
  { name: "DSA", level: 75, category: "technical strengths" },
  { name: "OOP", level: 85, category: "technical strengths" },
  { name: "AWS", level: 75, category: "technical strengths" },
  { name: "SDLC", level: 85, category: "technical strengths" },
];

const categories = ["frontend", "backend", "tools", "technical strengths"];

export const SkillsSection = () => {
  // Default category is frontend
  const [activeCategory, setActiveCategory] = useState("frontend");

  // Filter skills based on the selected category
  const filteredSkills = skills.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
           <span className="text-primary/100">My Skills</span>
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary/90"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="p-6 rounded-lg shadow-xs card-hover relative overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg 
                         bg-card hover:bg-gradient-to-r hover:from-primary hover:to-pink-500"
            >
              {/* Skill Content */}
              <div className="relative z-10 text-left mb-4">
                <h3 className="font-semibold text-lg text-foreground">{skill.name}</h3>
              </div>

              {/* Progress Bar */}
              <div className="relative z-10 w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              {/* Skill Level */}
              <div className="relative z-10 text-right mt-1">
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
