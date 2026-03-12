function saveGame(){

let save={

money:money,

investments:investments,

clickPower:clickPower,

prestigeLevel:prestigeLevel

}

localStorage.setItem(
"moneyEmpireSave",
JSON.stringify(save)
)

}

function loadGame(){

let save=JSON.parse(
localStorage.getItem("moneyEmpireSave")
)

if(save){

money=save.money

investments=save.investments

clickPower=save.clickPower

prestigeLevel=save.prestigeLevel

}

}

setInterval(saveGame,5000)

window.onload=loadGame