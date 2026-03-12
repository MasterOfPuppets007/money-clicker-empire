function spawnParticle(value){

let p=document.createElement("div")

p.className="particle"

p.innerText="+"+value

p.style.left=(window.innerWidth/2)+"px"

p.style.top="300px"

document.body.appendChild(p)

let y=300

let interval=setInterval(()=>{

y-=2

p.style.top=y+"px"

},10)

setTimeout(()=>{

clearInterval(interval)

p.remove()

},800)

}