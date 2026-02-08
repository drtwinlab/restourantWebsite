export default function contactPage() {

const content = document.querySelector("#content");
 
function createElement(){

return {
 

 formContainer() {
 const formBox = document.createElement("form");
 formBox.classList.add("form")
 formBox.style.maxWidth = "600px";
 formBox.style.margin = "2rem";
 formBox.addEventListener("submit", function(event) {
 event.preventDefault();
});

const fieldSetForm = document.createElement("fieldset");
formBox.appendChild(fieldSetForm);
 const formLegend = document.createElement("legend");
 formLegend.textContent = "Contact us";
 fieldSetForm.appendChild(formLegend);

const inputName = document.createElement("div");
inputName.classList.add("fieldContainer");
inputName.innerHTML = `
<label for="name" class="label"> Name </label>
<input id="name" class="form_input" type="text" autocomplete="name" name="name" placeholder=" " required/>
`;

const inputEmail = document.createElement("div");
inputEmail.classList.add("fieldContainer");
inputEmail.innerHTML = `
<label for="email" class="label"> E-Mail </label>
<input id="email" class="form_input" type="email" autocomplete="email" name="email" placeholder="example@mail.com" required/>
`;

const inputPhone = document.createElement("div");
inputPhone.classList.add("fieldContainer");
inputPhone.innerHTML = `
<label for="tel" class="label"> Phone </label>
<input type="tel" id="tel" name="tel" class="form_input" 
       autocomplete="tel" 
       placeholder=" " 
       required 
       pattern="[0-9]{5,15}" /> 
`;

const inputMessage = document.createElement("div");
inputMessage.classList.add("fieldContainer");
inputMessage.innerHTML = `
<label for="msg" class="label">Message</label>
<textarea id="msg" name="user_message" minlength="3" maxlength="150" placeholder="Hi, write your message to us here!" required></textarea>

`;

const inputSubmit = document.createElement("div");
inputSubmit.classList.add("fieldContainer");
inputSubmit.innerHTML = `
<button class="submitButton" type="submit">Send your message</button>

`;

fieldSetForm.appendChild(inputName);
fieldSetForm.appendChild(inputEmail);
fieldSetForm.appendChild(inputPhone);
fieldSetForm.appendChild(inputMessage);
fieldSetForm.appendChild(inputSubmit);

 return formBox;
},

}
}

const contactForm = createElement();
content.appendChild(contactForm.formContainer());



}