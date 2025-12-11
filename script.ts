// Funkce pro výpočet Fibonacciho posloupnosti
function vypocitejFibonacci(pocetMesicu: number): number[] {
    let posloupnost: number[] = [1]; 
    if (pocetMesicu > 1) {
        posloupnost.push(1);
        let i = 2;
        while (i < pocetMesicu) {
            posloupnost.push(posloupnost[i - 1] + posloupnost[i - 2]);
            i++;
        }
    }
    return posloupnost;
}

// Funkce pro vykreslení populace králíků
function vykresliPopulaci(pocetMesicu: number): void {
    const posloupnost: number[] = vypocitejFibonacci(pocetMesicu);
    const vystup = document.getElementById('vystup') as HTMLDivElement;

    vystup.innerHTML = '';

    posloupnost.forEach((pocetKraliku: number, mesic: number) => {
        const radek = document.createElement('div');
        radek.innerHTML = `Měsíc ${mesic + 1}: ` + '🐇'.repeat(pocetKraliku);
        vystup.appendChild(radek);
    });
}

document.getElementById('spustit')?.addEventListener('click', () => {
    const pocetMesicu = parseInt((document.getElementById('pocetMesicu') as HTMLInputElement).value, 10);
    if (pocetMesicu >= 1 && pocetMesicu <= 15) {
        vykresliPopulaci(pocetMesicu);
    } else {
        alert('Zadejte číslo mezi 1 a 15.');
    }
});