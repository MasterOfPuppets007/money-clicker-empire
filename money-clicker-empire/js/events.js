function randomEvent(){

let roll=Math.random()

if(roll<0.4){

let reward=500

money+=reward

alert("🎁 Investidor apareceu! +" + reward)

}

else if(roll<0.7){

let reward=money*0.5

money+=reward

alert("📈 Mercado explodiu! +" + Math.floor(reward))

}

else{

alert("📉 Crise econômica!")

money*=0.9

}

updateUI()

}

setInterval(randomEvent,120000)