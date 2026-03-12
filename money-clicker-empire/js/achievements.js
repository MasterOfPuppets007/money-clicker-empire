let achievements=[

{name:"Primeiro dinheiro",goal:10,done:false},

{name:"Rico",goal:1000,done:false},

{name:"Milionário",goal:1000000,done:false}

]

function checkAchievements(){

achievements.forEach(a=>{

if(!a.done && money>=a.goal){

a.done=true

alert("🏆 "+a.name)

}

})

}

function renderAchievements(){

let html=""

achievements.forEach(a=>{

html+=`

<div>

${a.name} ${a.done?"✅":"❌"}

</div>

`

})

document.getElementById("achievements").innerHTML=html

}