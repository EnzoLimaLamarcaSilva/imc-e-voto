let resposta = document.getElementById("resposta")

function classificarIMC(imc){
    // observar tabela do IMC
    if(imc >= 0 && imc < 18.5){
        return 'Magreza'
    }else if(imc >= 18.5 && imc < 25){
        return 'Normal'
    }else if(imc >= 25 && imc < 30){
        return 'Sobrepeso'
    }else if(imc >= 30 && imc <= 40){
        return 'Obesidade'
    }else if(imc > 40){
        return 'Obesidade grave'
    }else{
        return 'Dados inválidos, digite novamente!'
}


}

function calcularIMC(peso, altura){
    // imc = (peso/ altura * altura)
    let imc = peso / (altura*altura)
    return imc
}

function principal(){
    //leitura de dados
    let peso = Number(document.getElementById('peso').value)
    let altura = Number(document.getElementById('altura').value)

    //processo do problema
    let imc = (calcularIMC(peso,altura))
    let resultado = (classificarIMC(imc))

    // imprimir a resposta dos dados
    console.log(imc.toFixed(2))
    console.log(resultado)

    resposta.innerHTML = ``
    resposta.innerHTML += `O valor do seu IMC é: ${imc.toFixed(2)} <br>`
    resposta.innerHTML += `você está no nível: ${resultado} <br>`
    
    
}

principal()