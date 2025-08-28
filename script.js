// Criação JSON

var json1 = `{
    "id": 456,
    "nome": "Nirvana",
    "sobrenome": "Rock",
    "cidade": "1987",
    "pais": "Nevermind (1991)",
    "imagem": "<img src='img/GTY_nirvana_band_cf_160922_16x9_1600.jpg' width='200px'>",
    "link": "https://nirvana.com",
    


    "id2": 876,
    "nome2": "guns'n roses",
    "sobrenome2": "Rock",
    "cidade2": "1985",
    "pais2": "Appetite for Destruction (1987)",
    "imagem2": "<img src='img/e83kjcz493t51.jpg' width='200px'>",
    "link2": "https://www.gunsnroses.com/",


    "id3": 955,
    "nome3": "AC DC",
    "sobrenome3": "Rock",
    "cidade3": "1973",
    "pais3": "Back in Black (1980)",
    "imagem3": "<img src='img/Acdc-Merch-2.jpg' width='200px'>",
    "link3": "https://www.acdc.com/"

}`;

//Converter o texto STRING para JSON
var dados1 = JSON.parse(json1);

//Criar variável para o link
var link1 = `<a href="${dados1.link}">Visite nosso site</a>`;
var link2 = `<a href="${dados1.link2}">Visite nosso site</a>`;
var link3 = `<a href="${dados1.link3}">Visite nosso site</a>`;

//FRONT END
function valor() {
    var identificador = document.getElementById('valorDigitado').value

    if (identificador == dados1.id ) {
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('sobrenome').innerHTML = dados1.sobrenome
    document.getElementById('cidade').innerHTML = dados1.cidade
    document.getElementById('pais').innerHTML = dados1.pais
    document.getElementById('link').innerHTML = link1
    } else if (identificador == dados1.id2 ) {
        document.getElementById('imagem2').innerHTML = dados1.imagem2
        document.getElementById('nome2').innerHTML = dados1.nome2
        document.getElementById('sobrenome2').innerHTML = dados1.sobrenome2
        document.getElementById('cidade2').innerHTML = dados1.cidade2
        document.getElementById('pais2').innerHTML = dados1.pais2
        document.getElementById('link2').innerHTML = link2
        } else if (identificador == dados1.id3 ) {
            document.getElementById('imagem3').innerHTML = dados1.imagem3
            document.getElementById('nome3').innerHTML = dados1.nome3
            document.getElementById('sobrenome3').innerHTML = dados1.sobrenome3
            document.getElementById('cidade3').innerHTML = dados1.cidade3
            document.getElementById('pais3').innerHTML = dados1.pais3
            document.getElementById('link3').innerHTML = link3
            }
 else {
        document.getElementById('erro').innerHTML = "Registro inválido"
}
}


console.log(dados1)












