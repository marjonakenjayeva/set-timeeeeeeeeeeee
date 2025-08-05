let hour = document.getElementById("hour")
let minut = document.getElementById("minut")
let sekund = document.getElementById("sekund")

setInterval ( ()=> {
 let vaqt = new Date();
    
 let h = vaqt.getHours();
 let m = vaqt.getMinutes();
 let s = vaqt.getSeconds();

//Soatni tekshiramiz
   if (h < 10){
      h = "0" + h;
   } else{
      h = h;
   }
//Minutni tekshiramiz
   if (m < 10){
      m = "0" + m;
   } else{
      m = m;
   }
//Sekundni tekshiramiz
   if (s < 10){
      s = "0" + s;
   } else{
      s = s;
   }

 hour.innerText = h;
 minut.innerText = m;
 sekund.innerText = s;

}, 1000);