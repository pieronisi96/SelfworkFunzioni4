function Palindroma(frase) {
    
    if (frase.length != 0) {
    
        let stringaSenzaSpazi = frase.replace(/\W/g,'');
        let arrayStringa = stringaSenzaSpazi.split('').reverse();
        let stringaAlContrario = arrayStringa.join('');

        if (stringaSenzaSpazi == stringaAlContrario) {
            return true;
        }
    
    }
    
    return false;

}

console.log(Palindroma('i topi non avevano nipoti'));