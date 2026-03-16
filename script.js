const container = document.getElementById("notifications")

function showNotification(type){

const notification = document.createElement("div")

notification.classList.add("notification")
notification.classList.add(type)

notification.innerHTML = `
<span class="close" onclick="removeNotification(this)">×</span>
<b>${type.toUpperCase()}</b><br>
This is a ${type} notification
`

container.appendChild(notification)

setTimeout(()=>{
notification.remove()
},4000)

}

function removeNotification(btn){

btn.parentElement.remove()

}

function createMany(){

for(let i=0;i<10;i++){

setTimeout(()=>{
showNotification("info")
},i*300)

}

}

function clearAll(){

container.innerHTML=""

}