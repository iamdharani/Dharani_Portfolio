export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        <span className="text-primary/100">Experience</span>
      </h2>

      <div className="container mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* ---------------- EDUCATION ---------------- */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">Education</h3>

          <div className="space-y-5">
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">B.Tech in Information Technology</h4>
              <p className="text-muted-foreground">VSB College of Engineering Technical Campus</p>
              <p className="text-muted-foreground">CGPA – 8.5  |  2021 – 2025</p>
              
            </div>

            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">Higher Secondary School</h4>
              <p className="text-muted-foreground">St.Thomas Girls Higher Secondary School</p>
              <p className="text-muted-foreground">Grade – 93.7 %  |  2019 – 2021</p>
              
              
            </div>
          </div>
        </div>

        {/* ---------------- INTERNSHIPS ---------------- */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">Internships</h3>

          <div className="space-y-5">
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">Java Full-Stack Development Intern</h4>
              <p className="text-muted-foreground">Pantech Solutions | 2023</p>
              <a href="https://drive.google.com/file/d/1T1NYDlLEFsPU8GsPry0tk6YjOrqk44WW/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline"
              >
              <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
              Certificate
              </span>
              </a>
            </div>

            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">Python Development Intern</h4>
              <p className="text-muted-foreground">OneData Software Solutions | 2023</p>
              <a href="https://drive.google.com/file/d/10F3I8KySYFwf9I2ZOGjS4rB3Lcgm3J5O/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline"
              >
              <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
              Certificate
              </span>
              </a>
            </div>
          </div>
        </div>
      


      {/* ---------------- CERTIFICATIONS-------*/}

      <div className="md:col-span-2 mt-10">
          <h3 className="text-2xl font-semibold mb-4">Certifications</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1 */}
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">Software Engineering <br></br>Job Simulation</h4>
              <p className="text-muted-foreground">Forage | 2025</p>
              <a href="https://drive.google.com/file/d/1Za-4EghdL_AjT-z_l2MZbBtAYkOKMEOK/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="underline">
                <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
                  Certificate
                </span>
              </a>
            </div>

            {/* 2 */}
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">AWS Cloud Practitioner <br></br>Essentials</h4>
              <p className="text-muted-foreground">Simplilearn | 2025</p>
              <a href="https://drive.google.com/file/d/11woOoaeXU5rPYDY1i3f0wBs-PPIEqMNQ/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="underline">
                <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
                  Certificate
                </span>
              </a>
            </div>

            {/* 3 */}
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">Software Testing</h4>
              <p className="text-muted-foreground">NPTEL | 2024</p>
              <a href="https://drive.google.com/file/d/1dhs-KZcKFXyiXkCEhHAUkqsFX26zay30/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="underline">
                <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
                  Certificate
                </span>
              </a>
            </div>

            {/* 4 */}
            <div className="bg-card p-5 rounded-lg shadow-md border border-primary/20">
              <h4 className="text-xl font-bold">SQL Problem Solving</h4>
              <p className="text-muted-foreground">LeetCode | 2025</p>
              <a href="https://drive.google.com/file/d/1fbbjKxKoYW5OCK1dF4BeLWcapS32ukr3/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="underline">
                <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
                  Badge
                </span>
              </a>
            </div>

            

          </div>
        </div>


      </div>
    </section>
  );
};


