let isAdmin=false

function login(){

let pass = prompt("Enter admin password")

if(pass==="food123"){

isAdmin=true

document.getElementById("adminPanel").style.display="block"

}

}

function convertYoutube(url){

if(url.includes("watch?v="))
return "https://www.youtube.com/embed/"+url.split("watch?v=")[1]

if(url.includes("youtu.be/"))
return "https://www.youtube.com/embed/"+url.split("youtu.be/")[1]

return url

}

async function addVideo(){

let url=document.getElementById("videoURL").value

await db.collection("videos").add({

url:convertYoutube(url),
time:Date.now()

})

loadVideos()

}

async function uploadPhoto(){

const file=document.getElementById("photoUpload").files[0]

const ref=storage.ref("gallery/"+file.name)

await ref.put(file)

const url=await ref.getDownloadURL()

await db.collection("gallery").add({

url,
order:Date.now()

})

loadGallery()

}

async function addSeasoning(){

let name=document.getElementById("seasonName").value

let ingredients=document.getElementById("ingredients").value

let directions=document.getElementById("directions").value

await db.collection("seasonings").add({

name,
ingredients,
directions

})

loadSeasonings()

}
