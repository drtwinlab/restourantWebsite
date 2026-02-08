import "./styles.css";
import mainPage from "./mainpage.js";
import menuPage from "./menu.js";
import contactPage from "./contactus.js";

function fullReset() {
content.replaceChildren();
window.scrollTo(0, 0);
}
function pageSwitch() {

const aboutButton = document.querySelector("#AboutNavBtn");
const menuButton = document.querySelector("#MenuNavBtn");
const contactButton = document.querySelector("#ContactNavBtn");
const aboutButton2 = document.querySelector("#AboutNavBtn2");
const menuButton2 = document.querySelector("#MenuNavBtn2");
const contactButton2 = document.querySelector("#ContactNavBtn2");

function headerSwitch() {
menuButton.addEventListener("click", () => {
fullReset();
menuPage();
})

aboutButton.addEventListener("click", () => {
fullReset();  
mainPage();  
})


contactButton.addEventListener("click", () => {
fullReset();
contactPage();
})
}

function footerSwitch() {
menuButton2.addEventListener("click", () => {
fullReset();
menuPage();
})

aboutButton2.addEventListener("click", () => {
fullReset();  
mainPage();  
})


contactButton2.addEventListener("click", () => {
fullReset();
contactPage();
})
}

return (headerSwitch(), footerSwitch());

}

mainPage();
pageSwitch();
