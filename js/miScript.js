document.getElementById('pesosMonedas').addEventListener("submit", convertirMonedas);

class Convertidor{
    constructor(pesos){
        this.pesos = pesos;
    }

    dolar(){
        return this.pesos * 0.054;
    }

    euro(){
        return this.pesos * 0.047;
    }

    won(){
        return this.pesos * 78.36;
    }

    yen(){
        return this.pesos * 8.24;
    }
}

function convertirMonedas(e){
    e.preventDefault();

    const pesos = document.getElementById('pesos').value;

    localStorage.setItem('pesos', JSON.stringify(pesos));

    alert("Se ha convertido");

    const m = new Convertidor(pesos);

    document.getElementById("dolares").innerHTML = "🇺🇸 $" + m.dolar().toFixed(2);
    document.getElementById("euros").innerHTML = "🇪🇺 €" + m.dolar().toFixed(2);
    document.getElementById("wones").innerHTML = "🇰🇷 ₩" + m.dolar().toFixed(2);
    document.getElementById("yenes").innerHTML = "🇯🇵 ¥" + m.dolar().toFixed(2);
}