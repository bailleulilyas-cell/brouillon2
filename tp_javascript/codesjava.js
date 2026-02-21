/*
let x =prompt('Entier');
let b= prompt('la base'); 

function conversionBasedb(x, b) {
    const symboles = "0123456789ABCDEF";
    let a = "";

    while (x > 0) {
        a = symboles[x % b] + a;
        x = parseInt(x / b);
    }

    return a;
}

alert(conversionBasedb(x,b))



function ajout_p() {
    let p = document.querySelector("p");
    if (p) {
        p.remove();
    } else {
        let new_p = document.createElement("p");
        document.body.appendChild(new_p);
        new_p.innerHTML = "ajout d'un paragraphe";
    }
}
*/

function ajout_p(){
	let new_p=document.createElement("p");
	document.body.appendChild(new_p);
	new_p.innerHTML="ajout d'un paragraphe";
}