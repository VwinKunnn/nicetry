import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skills = [
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "Language" },
    { name: "Next.js", category: "Framework" },
    { name: "TailwindCSS", category: "Styling" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "AWS", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "Git", category: "Tools" },
    { name: "Figma", category: "Design" },
  ];

  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Skills &
            </span>
            <span className="text-foreground"> Technologies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div key={category} className="glass rounded-2xl p-6 shadow-card hover:shadow-hover transition-smooth">
              <h3 className="text-xl font-semibold mb-4 text-accent">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill) => (
                    <Badge 
                      key={skill.name} 
                      variant="secondary"
                      className="hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill.name}
                    </Badge>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;