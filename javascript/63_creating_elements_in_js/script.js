const container=document.querySelector('.container')




for(let i=1;i<=100;i++){
    const imgdiv=document.createElement('div')
    imgdiv.classList.add('img-container')
    imgdiv.innerHTML=`<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
    <p>${i}</p>
    `
    container.append(imgdiv)
}







// let myhtml=``
// for(let i=1;i<=100;i++){
//     myhtml += `
//     <div class="img-container">
//               <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
//              <p>${i}</p>
//        </div> 
//     `
// }
// container.innerHTML=myhtml




// for(let i=2;i<=100;i++){
//     const imgcontainer=document.createElement('div')
// imgcontainer.classList.add('img-container')
// const image=document.createElement('img')
// image.src=`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
// const paragraph=document.createElement('p')
// paragraph.innerText=i
// imgcontainer.append(image,paragraph)
// container.append(imgcontainer)
// }



// let myimg=document.querySelector("body > div > div:nth-child(3)")
// // myimg.remove()
// // myimg.parentElement.removeChild(myimg)
// // myimg.parentElement.removeChild(myimg)
// const rcontainer=document.querySelector("body > div")
// // rcontainer.remove()
// // container=null
// // rcontainer=null



let relement=document.querySelector("body > div > div:nth-child(3)")
relement.parentElement.removeChild(relement)


// let rbody=document.querySelector("body")
// rbody.remove()
// rbody=null