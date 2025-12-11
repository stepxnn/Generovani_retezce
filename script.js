var _a;
// Funkce pro výpočet Fibonacciho posloupnosti
function vypocitejFibonacci(pocetMesicu) {
    var posloupnost = [1];
    if (pocetMesicu > 1) {
        posloupnost.push(1);
        var i = 2;
        while (i < pocetMesicu) {
            posloupnost.push(posloupnost[i - 1] + posloupnost[i - 2]);
            i++;
        }
    }
    return posloupnost;
}
// Funkce pro vykreslení populace králíků
function vykresliPopulaci(pocetMesicu) {
    var posloupnost = vypocitejFibonacci(pocetMesicu);
    var vystup = document.getElementById('vystup');
    vystup.innerHTML = '';
    posloupnost.forEach(function (pocetKraliku, mesic) {
        var radek = document.createElement('div');
        radek.innerHTML = "M\u011Bs\u00EDc ".concat(mesic + 1, ": ") + '🐇'.repeat(pocetKraliku);
        vystup.appendChild(radek);
    });
}
(_a = document.getElementById('spustit')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', function () {
    var pocetMesicu = parseInt(document.getElementById('pocetMesicu').value, 10);
    if (pocetMesicu >= 1 && pocetMesicu <= 15) {
        vykresliPopulaci(pocetMesicu);
    }
    else {
        alert('Zadejte číslo mezi 1 a 15.');
    }
});
