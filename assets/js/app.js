const workspaces = [
  {name:"Projects",index:"01 / BUILD",description:"Plan ideas, milestones and portfolio projects.",url:"projects/"},
  {name:"Code Vault",index:"02 / CODE",description:"Keep reusable code, scripts and technical notes.",url:"codevault/"},
  {name:"Novels",index:"03 / WRITE",description:"Develop story ideas, outlines and manuscripts.",url:"novels/"},
  {name:"Applications",index:"04 / CAREER",description:"Organize career preparation and applications.",url:"applications/"},
  {name:"AI Labs",index:"05 / EXPERIMENT",description:"Document responsible AI experiments and prototypes.",url:"ai-labs/"},
  {name:"Creations",index:"06 / CREATE",description:"Collect original designs, video plans and media work.",url:"creations/"},
  {name:"Documents",index:"07 / ORGANIZE",description:"Maintain non-sensitive references and learning notes.",url:"documents/"}
];

const root = document.querySelector("#workspace");
if (root) {
  workspaces.forEach(({name,index,description,url}) => {
    const link = document.createElement("a");
    link.className = "tile";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const marker = document.createElement("span");
    marker.className = "tile-index";
    marker.textContent = index;
    const title = document.createElement("h3");
    title.textContent = name;
    const summary = document.createElement("p");
    summary.textContent = description;
    link.append(marker,title,summary);
    root.append(link);
  });
}
