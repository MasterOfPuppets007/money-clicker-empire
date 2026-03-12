function openChest(){

let reward=Math.floor(Math.random()*500)+100

money+=reward

alert("🎁 Você ganhou "+reward)

updateUI()

}