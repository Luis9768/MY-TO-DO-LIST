const listaSelect = ["pendente","andamento","concluída"]
listaSelect.forEach(function(status){
let primeiraMaiuscula = status.charAt(0).toLocaleUpperCase();
let sliceNoStatus = status.slice(1);
let palavraCompleta = primeiraMaiuscula+sliceNoStatus;

console.log("Palavra completa minuscula: "+status);
console.log("Aplicando ChartAt(0): "+primeiraMaiuscula)
console.log("Aplicando Slice (1): "+sliceNoStatus)
console.log("Palavra completa maiuscula: "+palavraCompleta)


})