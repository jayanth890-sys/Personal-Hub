const workspaces=[
["Projects","Plan and track builds, milestones and outcomes","https://github.com/jayanth890-sys/Personal-Projects"],
["Code Vault","Reusable code, scripts and technical notes","https://github.com/jayanth890-sys/Personal-CodeVault"],
["Novels","Story ideas, outlines and manuscript drafts","https://github.com/jayanth890-sys/Personal-Novels"],
["Applications","Career preparation and application tracking","https://github.com/jayanth890-sys/Personal-Applications"],
["AI Labs","Responsible AI experiments and prototypes","https://github.com/jayanth890-sys/Personal-AI-Labs"],
["Creations","Original designs, video plans and media work","https://github.com/jayanth890-sys/Personal-Creations"],
["Documents","Organized non-sensitive reference material","https://github.com/jayanth890-sys/Personal-Documents"]
];
const root=document.querySelector("#workspace");
workspaces.forEach(([name,description,url])=>{const a=document.createElement("a");a.className="tile";a.href=url;a.target="_blank";a.rel="noopener noreferrer";const h=document.createElement("h3");h.textContent=name;const p=document.createElement("p");p.textContent=description;a.append(h,p);root.append(a)});