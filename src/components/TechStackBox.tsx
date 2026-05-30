import TechStackIcon from "./TechStackIcon";


const icons = [
  { name: "java", caption: "Java" },
  { name: "go", caption: "Go" },
  { name: "js", caption: "JavaScript" },
  { name: "typescript", caption: "TypeScript" },
  { name: "html5", caption: "HTML5" },
  { name: "css3", caption: "CSS3" },
  { name: "tailwindcss", caption: "Tailwind CSS" },
  { name: "react", caption: "React" },
  { name: "nodejs", caption: "Node.js" },
  { name: "spring", caption: "Spring Boot" },
  { name: "aws", caption: "AWS" },
  { name: "git", caption: "Git" },
  { name: "github", caption: "GitHub" },
  { name: "docker", caption: "Docker" },
  { name: "bash", caption: "Bash" },
  { name: "linux", caption: "Linux" },
  { name: "postgresql", caption: "PostgreSQL" },
  { name: "mysql", caption: "MySQL" },
  { name: "postman", caption: "Postman" },
  { name: "vscode", caption: "VS Code" },
];


export default function TechStackBox() {
    return (
        <div className="border-2 border-green-600 p-2 rounded-lg bg-black/60 font-mono flex-1 min-w-[34rem]">
            <div className="text-green-600 mb-2 font-semibold">&gt; ls tech-stack</div>
            <div className="flex flex-wrap gap-2 pl-4">
                {icons.map((icon) => (
                    <TechStackIcon name={icon["name"]} caption={icon["caption"]}/>
                ))}
            </div>
        </div>
    )
}