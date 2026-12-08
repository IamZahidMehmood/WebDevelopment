const h1=document.querySelector('h1')
const container=document.querySelector('.container')
const card=document.querySelector('.card')
// container.appendChild(h1)
// container.appendChild(h1.cloneNode(true))
// container.appendChild(card.cloneNode(true))
// const newcard=card.cloneNode()
// newcard.innerHTML=2
// container.appendChild(newcard)
for(let i=2;i<=100;i++){
const newcard=card.cloneNode()
newcard.innerHTML=i;
container.appendChild(newcard)
}