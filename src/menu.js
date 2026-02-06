export default function menuDom(){
const content = document.querySelector("#content");

function productConstructorFabric(imageLink, headline, description, price) {

    return {
        imageLink: imageLink,
        headline: headline, 
        description: description,
        price: price,
    }

}

function createElement(){
return {
 createFlexContainer() {
 const flexContainer = document.createElement("div");
 flexContainer.classList.add("cardContainer")
 flexContainer.style.maxWidth = "200px";
 flexContainer.style.margin = "2rem";
 return flexContainer;
},

 addContentHeader(Headertext) {

const introHeader = document.createElement("h2");
introHeader.textContent = Headertext;
introHeader.style.wordBreak = "break-word;";
return introHeader;
},

 addContentText(contentText) {

const introText = document.createElement("p");
introText.textContent = contentText;

return introText;
}, 

 addPrice(price) {

const priceText = document.createElement("p");
priceText.textContent = price;
priceText.style.textAlign = "left";
priceText.style.fontSize = "1.4rem"
return priceText;
}, 

addImage(srclink) {
const insideImg = document.createElement("img");   
insideImg.src = srclink;
insideImg.alt = "Image of Dish";
insideImg.style.maxWidth = "200px"; 
insideImg.style.minWidth = "200px";
insideImg.style.width = "100%";
insideImg.style.height = "auto";
insideImg.style.aspectRatio = "200 / 200";
insideImg.style.alignSelf = "flex-start"; 

return insideImg;
},

};
}

function createFullCard(product) {
const card = createElement().createFlexContainer();
content.appendChild(card);

card.appendChild(createElement().addImage(product.imageLink));
card.appendChild(createElement().addContentHeader(product.headline));
card.appendChild(createElement().addContentText(product.description));
card.appendChild(createElement().addPrice(product.price));
}

const menuItems = [
  {
    img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Grüner Garten',
    desc: 'Frischer Salat mit Avocado, gerösteten Nüssen und hausgemachtem Pesto-Dressing.',
    price: "12€"
  },
    {
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&h=800&auto=format&fit=crop",
    name: 'Schoko-Sünde',
    desc: 'Zartbitter-Schokoladenkuchen mit einem flüssigen Kern und Vanilleeis.',
    price: "8€"
  },
  {
    img: "https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Mitternachts-Steak',
    desc: 'Saftiges Rindersteak mit Rosmarinkartoffeln und aromatischer Kräuterbutter.',
    price: "29€"
  },
  {
    img: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Rustikale Pizza',
    desc: 'Dünner Teig, sonnengereifte Tomaten, frisches Basilikum und echter Mozzarella.',
    price: "14€"
  },
  {
    img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Meeresfrüchte-Pasta',
    desc: 'Feine Linguine mit Garnelen und Muscheln in einer leichten Weißwein-Sahnesauce.',
    price: "19€"
  },
  {
    img: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Alpen-Burger',
    desc: 'Saftiges Rindfleisch, karamellisierte Zwiebeln und würziger Bergkäse auf Brioche-Teig.',
    price: "17€"
  },
  {
    img: "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Frühstücks-Bowl',
    desc: 'Griechischer Joghurt mit Knuspermüsli, Honig und exotischen Früchten der Saison.',
    price: "9€"
  },
  {
    img: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Schoko-Sünde',
    desc: 'Zartbitter-Schokoladenkuchen mit einem flüssigen Kern und Vanilleeis.',
    price: "8€"
  },
{
    img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&h=800&auto=format&fit=crop",
    name: 'Pesto Linguine',
    desc: 'Hausgemachte Pasta mit Basilikumpesto, Kirschtomaten und Pinienkernen.',
    price: "15€"
  },
  {
    img: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Pesto-Pasta',
    desc: 'Hausgemachte Penne mit Basilikum-Pesto, Pinienkernen und Parmesan-Hobeln.',
    price: "13€"
  },
  {
    img: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Crispy Chicken',
    desc: 'Knuspriges Hähnchenfilet mit Süßkartoffel-Pommes und Dip nach Wahl.',
    price: "15€"
  },
  {
    img: "https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Rotes Curry',
    desc: 'Scharfes thailändisches Curry mit Kokosmilch, Gemüse und Duftreis.',
    price: "16€"
  },
  {
    img: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Trüffel-Pommes',
    desc: 'Goldgelbe Fritten veredelt mit Trüffelöl und frisch geriebenem Pecorino.',
    price: "7€"
  },
  {
    img: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Vegetarisches Glück',
    desc: 'Indisches Linsencurry mit Kreuzkümmel, Koriander und warmem Naan-Brot.',
    price: "12€"
  },
  {
    img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    name: 'Burrito Grande',
    desc: 'Großer Weizentortilla gefüllt mit Bohnen, Mais, Fleisch und pikanter Salsa.',
    price: "11€"
  }
];

menuItems.forEach(item => {
  const card = productConstructorFabric(item.img, item.name, item.desc, item.price);
  createFullCard(card);
});
}

