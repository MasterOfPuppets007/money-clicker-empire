function prestige(){

if(money>=1000000){

prestigeLevel++

money=0

investments.forEach(i=>{

i.amount=0
i.cost=10

})

alert("👑 Prestige "+prestigeLevel)

}

}