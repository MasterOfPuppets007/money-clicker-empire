let money=0

let clickPower=1

let prestigeLevel=0

let investments=[

{
name:"Freelancer",
cost:10,
profit:1,
amount:0,
img:"assets/freelancer.png"
},

{
name:"Loja",
cost:100,
profit:8,
amount:0,
img:"assets/shop.png"
},

{
name:"Fábrica",
cost:1000,
profit:40,
amount:0,
img:"assets/factory.png"
},

{
name:"Banco",
cost:10000,
profit:200,
amount:0,
img:"assets/bank.png"
}

]

function clickMoney(){

money+=clickPower*(1+prestigeLevel)

spawnParticle(clickPower)

checkAchievements()

updateUI()

}

function moneyPerSecond(){

let total=0

investments.forEach(i=>{

total+=i.amount*i.profit

})

return total*(1+prestigeLevel)

}

function buy(i){

let inv=investments[i]

if(money>=inv.cost){

money-=inv.cost

inv.amount++

inv.cost=Math.floor(inv.cost*1.2)

}

updateUI()

}

function renderInvestments(){

let html=""

investments.forEach((inv,i)=>{

html+=`

<div class="card">

<img src="${inv.img}">

<h3>${inv.name}</h3>

<p>Qtd: ${inv.amount}</p>

<p>${inv.profit}/s</p>

<button onclick="buy(${i})">

Comprar ${inv.cost}

</button>

</div>

`

})

document.getElementById("investmentList").innerHTML=html

}

function updateUI(){

document.getElementById("money").innerText=
"💰 "+Math.floor(money)

document.getElementById("perSecond").innerText=
"⚡ "+moneyPerSecond()+"/s"

document.getElementById("prestige").innerText=
"👑 "+prestigeLevel

renderInvestments()

renderUpgrades()

renderAchievements()

}

function gameLoop(){

money+=moneyPerSecond()/10

updateUI()

}

setInterval(gameLoop,100)

updateUI()