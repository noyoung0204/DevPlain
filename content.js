document.body.style.width = "50%";
document.body.style.marginLeft = "0";
document.body.style.borderRight = "2px solid #ccc"

const sidePanel = document.createElement("div");

sidePanel.id = "my-side-panel"
sidePanel.innerHTML = "<h1>쉬운 설명창</h1>"

document.body.appendChild(sidePanel);

sidePanel.style.position = "fixed";
sidePanel.style.top = "0";
sidePanel.style.right = "0";
sidePanel.style.width = "50%";
sidePanel.style.height = "100%";
sidePanel.style.backgroundColor = "#f4f4f4";
sidePanel.style.zIndex = "999999";