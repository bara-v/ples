function datum(){
    let dnes = new Date();
    let den = dnes.getDate();
    let mesic = dnes.getMonth()+1;
    let rok = dnes.getFullYear();
    let dny = ["neděle","pondělí","úterý","středa","čtvrtek","pátek","sobota"]
    let x = dnes.getDay();
    document.getElementById("datum").innerText="Dnes je "+dny[x]+" "+den+". "+mesic+". "+rok;    

}
datum()


function ples(){
    let dnes = new Date();
    let nyni = dnes.getTime();
    let parba = new Date(2027,0,23)
    let dd = parba.getTime()
    let zbyva =Math.floor((dd-nyni)/(1000*60*60*24))
    document.getElementById("ples").innerText="Do plesu CMG zbývá "+zbyva+" dní."

}
ples()