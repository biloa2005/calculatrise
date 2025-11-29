//DOM
const touches =[... document.querySelectorAll(".button")];

const listekeycode = touches.map(touche=>touche.dataset.key);
const ecran=document.querySelector(".ecran");

document.addEventListener("keydown",(e)=>{
    const valeur= e.keyCode.toString();
   calculer(valeur)
})
document.addEventListener("click", (e)=>{
    const valeur = e.target.dataset.key
    calculer(valeur)
})
 const calculer=(valeur)=>{
    if(listekeycode.includes(valeur)){
        switch(valeur){
            case "8":
                ecran.textContent ="";
                break;
                case "13":
                    const calcul= eval(ecran.textContent)
                    ecran.textContent=calcul;
                    default:
                        const indexkeycode =listekeycode.indexOf(valeur);
                         const touche =touches[indexkeycode];
                        ecran.textContent+= touche.innerHTML
                        }
       
    }
 }
 window.addEventListener("error",(e)=>{
    alert("une erreur est survenue dans votre calcul:"+ e.message)
 })