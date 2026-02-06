
export default function mainPageContent(){
const content = document.querySelector("#content")

const header = document.createElement("h1");
header.textContent = "Restaurant in der Nähe";
content.appendChild(header);

function createFlexContainer() {
 const flexContainer = document.createElement("div");
 flexContainer.classList.add("introDiv")
 return flexContainer;
}

function addImage(srclink) {
const insideImg = document.createElement("img");   
insideImg.src = srclink;
insideImg.alt = "Image of Restaurant";
insideImg.style.maxWidth = "500px"; 
insideImg.style.minWidth = "200px";
insideImg.style.width = "100%";
insideImg.style.height = "auto";
insideImg.style.aspectRatio = "466 / 310";
insideImg.style.alignSelf = "flex-start";

return insideImg;
}
function addContentHeader() {

const introHeader = document.createElement("h2");
introHeader.textContent = "Komm zu uns, um die wahre Natur des Essens zu entdecken!";
return introHeader;
}

function addContentText() {

const introText = document.createElement("p");
introText.textContent = "Wir laden Sie herzlich ein, uns zu den angegebenen Zeiten zu besuchen. Bitte finden Sie sich rechtzeitig vor Ihrem Termin in unseren Räumlichkeiten ein, damit wir Sie bestmöglich betreuen können.";

return introText;
}

const introContainer = createFlexContainer();
const insideImg = addImage("https://as1.ftcdn.net/v2/jpg/01/12/25/74/1000_F_112257403_IE7hN2cUR6W9PZvSQAwDOUUT7S7fbeGk.jpg");

const introparagraph = document.createElement("div");

introparagraph.appendChild(addContentHeader());
introparagraph.appendChild(addContentText());

content.appendChild(introContainer);
introContainer.appendChild(insideImg);
introContainer.appendChild(introparagraph);

const newBlock = createFlexContainer();
content.appendChild(newBlock);


const newBlockContainer = document.createElement("div");
newBlockContainer.appendChild(addContentHeader());
newBlockContainer.appendChild(addContentText());

newBlock.appendChild(newBlockContainer);
newBlock.appendChild(addImage("https://www.lift-online.de/fileadmin/_processed_/5/3/csm_L_artista-Stuttgart-c-Ronny_703571b6f5.jpg"));

}



