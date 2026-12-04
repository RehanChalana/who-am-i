import TechStackIcon from "./TechStackIcon";


const icons = [
  // Languages
  { name: "java", caption: "Java" },
  { name: "c++", caption: "C++" },
  { name: "go", caption: "Go" },
  { name: "js", caption: "JavaScript" },
  { name: "typescript", caption: "TypeScript" },

  // Frontend
  { name: "html5", caption: "HTML5" },
  { name: "css3", caption: "CSS3" },
  { name: "tailwindcss", caption: "Tailwind CSS" },
  { name: "react", caption: "React" },
  { name: "nextjs2", caption: "Next.js" },
  { name: "reactrouter", caption: "React Router" },

  // Backend
  { name: "nodejs", caption: "Node.js" },
  { name: "spring", caption: "Spring Boot" },
  { name: "swagger", caption: "Swagger" },

  // Cloud & tooling
  { name: "aws", caption: "AWS" },
  { name: "vercel", caption: "Vercel" },
  { name: "docker", caption: "Docker" },
  { name: "kubernetes", caption: "Kubernetes" },
  { name: "podman", caption: "Podman" },
  { name: "git", caption: "Git" },
  { name: "github", caption: "GitHub" },
  { name: "gitlab", caption: "GitLab" },
  { name: "vitejs", caption: "Vite" },
  { name: "npm", caption: "npm" },
  { name: "eslint", caption: "ESLint" },
  { name: "opencode", caption: "OpenCode" },
  { name: "claude", caption: "Claude" },

  // Systems
  { name: "bash", caption: "Bash" },
  { name: "linux", caption: "Linux" },

  // Databases
  { name: "postgresql", caption: "PostgreSQL" },
  { name: "mysql", caption: "MySQL" },

  // Tools
  { name: "postman", caption: "Postman" },
  { name: "vscode", caption: "VS Code" },
];


export default function TechStackBox() {
    return (
        <div className="@container border-2 border-green-600 p-3 @2xl:p-4 rounded-lg bg-black/60 font-mono min-w-0 h-full flex flex-col">
            <div className="text-green-600 mb-2 font-semibold text-sm @2xl:text-base">&gt; ls tech-stack</div>
            <div className="flex flex-wrap content-center gap-1.5 @sm:gap-2 pl-1 @2xl:pl-2 flex-1">
                {icons.map((icon) => (
                    <TechStackIcon key={icon.name} name={icon.name} caption={icon.caption}/>
                ))}
            </div>
        </div>
    )
}
