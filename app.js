async function loadVideos(){

const snapshot = await db.collection("videos").orderBy("time","desc").get()

const container = document.getElementById("videoContainer")

container.innerHTML=""

snapshot.forEach(doc=>{

let data=doc.data()

let div=document.createElement("div")

div.innerHTML=`<iframe src="${data.url}" allowfullscreen></iframe>`

container.appendChild(div)

})

}

async function loadGallery(){

const snapshot = await db.collection("gallery").orderBy("order").get()

const container = document.getElementById("galleryContainer")

container.innerHTML=""

snapshot.forEach(doc=>{

let data=doc.data()

let img=document.createElement("img")

img.src=data.url

container.appendChild(img)

})

}

async function loadSeasonings(){

const snapshot=await db.collection("seasonings").get()

const container=document.getElementById("seasoningContainer")

container.innerHTML=""

snapshot.forEach(doc=>{

let data=doc.data()

let div=document.createElement("div")

div.className="seasoning"

div.innerHTML=`

<h3>${data.name}</h3>

<b>Ingredients</b>

<p>${data.ingredients}</p>

<b>Directions</b>

<p>${data.directions}</p>

`

container.appendChild(div)

})

}

loadVideos()

loadGallery()

loadSeasonings()
