import "bootstrap";
import "./style.css";




window.onload = function () {
  //write your code here
  let rng = (x) => {
    return Math.floor(Math.random() * x)
  }
  let cardchange = () => {
    console.log("CHANGE")
    let cardnum = rng(13) + 1
    let cardsuit = rng(4)
    if (cardnum < 11 && cardnum > 1) {
      document.getElementById("number").innerHTML = cardnum;
    }
    else if (cardnum == 1) {
      document.getElementById("number").innerHTML = "A";
    }
    else if (cardnum == 11) {
      document.getElementById("number").innerHTML = "J";
    }
    else if (cardnum == 12) {
      document.getElementById("number").innerHTML = "Q";
    }
    else if (cardnum == 13) {
      document.getElementById("number").innerHTML = "K";
    }
    if (cardsuit == 0) {
      document.getElementById("top-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-spade-shape-icon.png";
      document.getElementById("top-icon").alt = "pica";
      document.getElementById("bottom-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-spade-shape-icon.png";
      document.getElementById("bottom-icon").alt = "pica";
    }
    else if (cardsuit == 1) {
      document.getElementById("top-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-club-shape-icon.png";
      document.getElementById("top-icon").alt = "trébol";
      document.getElementById("bottom-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-club-shape-icon.png";
      document.getElementById("bottom-icon").alt = "trébol";
    }
    else if (cardsuit == 2) {
      document.getElementById("top-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-heart-shape-icon.png";
      document.getElementById("top-icon").alt = "corazón";
      document.getElementById("bottom-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-heart-shape-icon.png";
      document.getElementById("bottom-icon").alt = "corazón";
    }
    else if (cardsuit == 3) {
      document.getElementById("top-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-diamond-shape-icon.png";
      document.getElementById("top-icon").alt = "diamante";
      document.getElementById("bottom-icon").src = "https://uxwing.com/wp-content/themes/uxwing/download/sport-and-awards/playing-card-diamond-shape-icon.png";
      document.getElementById("bottom-icon").alt = "diamante";
    }
  };
  document.getElementById("manual").addEventListener("click", cardchange)
  let act = 0
  let inter = 0
  let autogen = () => {
    act == 0 ? act = 1 : act = 0;
    if (act == 1) {
      cardchange()
      document.getElementById("auto").innerHTML = "Apagar Auto Generador"
      inter = setInterval(cardchange, 10000)
    }
    else if (act == 0) {
      document.getElementById("auto").innerHTML = "Encender Auto Generador"
      clearInterval(inter)
    }
  }
  document.getElementById("auto").addEventListener("click", autogen)
  let hform = this.document.getElementById("height")
  let wform = this.document.getElementById("width")
  let card = this.document.getElementById("card")
  let reset = this.document.getElementById("reset")
  let hchange = () => {
    console.log(typeof hform.value)
    console.log(typeof wform.value)
    if (typeof Number(hform.value) == "number"){
    card.style.height = `${hform.value}vw`
    hform.value = ""
    }
    else{
      hform.value = ""
    }
  }
  let wchange = () => {
    if (typeof Number(wform.value) == "number"){
    card.style.width = `${wform.value}vw`
    wform.value = ""
    }
    else{
      wform.value=""
    }
  }
  hform.addEventListener("focusout", hchange)
  wform.addEventListener("focusout", wchange)
  cardchange()
  function def(){
    card.style.height = "30vw"
    card.style.width = "20vw"
    wform.value = ""
    hform.value = ""
  }
  reset.addEventListener("click", def )
}
