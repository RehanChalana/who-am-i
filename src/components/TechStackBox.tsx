import TechStackIcon from "./TechStackIcon";


const icons = [
  { name: "java", caption: "Java" },
  { name: "go", caption: "Go" },
  { name: "postgresql", caption: "PostgreSQL" },
  { name: "mysql", caption: "MySQL" },
  { name: "js", caption: "JavaScript" },
  { name: "typescript", caption: "TypeScript" },
  { name: "html5", caption: "HTML5" },
  { name: "css3", caption: "CSS3" },
  { name: "react", caption: "React" },
  { name: "nodejs", caption: "Node.js" },
  { name: "aws", caption: "AWS" },
  { name: "git", caption: "Git" },
  { name: "spring", caption: "Spring Boot" },
  { name: "tailwindcss", caption: "Tailwind CSS" },
  { name: "postman", caption: "Postman" },
  { name: "vscode", caption: "VS Code" },
  { name: "docker", caption: "Docker" },
  { name: "github", caption: "GitHub" },
  { name: "bash", caption: "Bash" },
  { name: "linux", caption: "Linux" }
];


export default function TechStackBox() {
    return (
        <div className="border-2 border-green-600 p-2 rounded-lg bg-black/60 max-w-lg font-mono">
            <div className="text-green-600 mb-2 font-semibold">&gt; ls tech-stack</div>
            <div className="flex flex-wrap gap-2 pl-4">
                {icons.map((icon) => (
                    <TechStackIcon name={icon["name"]} caption={icon["caption"]}/>
                ))}
            </div>
            
        </div>
    )
}