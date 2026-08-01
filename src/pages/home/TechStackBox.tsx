import TechStackIcon from "./TechStackIcon";


const icons = [
  { name: "java", caption: "Java" },
  { name: "c", caption: "C" },
  { name: "c++", caption: "C++" },
  { name: "go", caption: "Go" },
  { name: "js", caption: "JavaScript" },
  { name: "typescript", caption: "TypeScript" },
  { name: "html5", caption: "HTML5" },
  { name: "css3", caption: "CSS3" },
  { name: "tailwindcss", caption: "Tailwind CSS" },
  { name: "react", caption: "React" },
  { name: "nextjs2", caption: "Next.js" },
  { name: "nodejs", caption: "Node.js" },
  { name: "spring", caption: "Spring Boot" },
  { name: "aws", caption: "AWS" },
  { name: "git", caption: "Git" },
  { name: "github", caption: "GitHub" },
  { name: "gitlab", caption: "GitLab"},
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
        <div className="border-2 border-green-600 p-2 rounded-lg bg-black/60 font-mono min-w-0">
            <div className="text-green-600 mb-2 font-semibold text-sm lg:text-base">&gt; ls tech-stack</div>
            <div className="flex flex-wrap gap-2 pl-2 sm:pl-4">
                {icons.map((icon) => (
                    <TechStackIcon key={icon.name} name={icon.name} caption={icon.caption}/>
                ))}
            </div>
        </div>
    )
}