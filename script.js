console.log ("teste funcionou")


function enviarFormulario(evento){
    evento.preventDefault();


const email = document.getElementById("email").value
console.log(email);


const senha = document.getElementById("senha").value

if(email  == "ggggggamil@gmail.com" && senha ==134) {
alert("Login feito com sucesso")

} else {
    alert("email ou senha incorretos")
}

}

const titulo = document.getElementById("titulo-principal")
console.log(titulo);

const email = document.getElementById("email")






const senha = document.getElementById("senha")
console.log(senha);