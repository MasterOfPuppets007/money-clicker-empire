let upgrades=[

{
name:"Mouse Melhorado",
cost:500,
done:false,
effect:function(){

clickPower+=1

}

},

{
name:"Mouse Profissional",
cost:2000,
done:false,
effect:function(){

clickPower+=5

}

},

{
name:"Clique Turbo",
cost:10000,
done:false,
effect:function(){

clickPower+=20

}

}

]

function buyUpgrade(i){

let u=upgrades[i]

if(!u.done && money>=u.cost){

money-=u.cost

u.done=true

u.effect()

updateUI()

}

}

function renderUpgrades(){

let html=""

upgrades.forEach((u,i)=>{

if(!u.done){

html+=`

<div class="card">

<b>${u.name}</b>

<br>

<button onclick="buyUpgrade(${i})">

Comprar ${u.cost}

</button>

</div>

`

}

})

document.getElementById("upgrades").innerHTML=html

}