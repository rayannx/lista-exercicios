let idade = 12;
let generoFilme = "terror"
let temAcompanhanteAdulto = false

if (idade > 16 || temAcompanhanteAdulto === true){
  console.log("Você pode assistir a todas às categorias de filmes")
} 

  switch (generoFilme){
    case "romance":
      if (idade > 12){
        console.log("Pode assistir ao filme")
      }else {
        console.log("Você não pode assistir ao filme")
      }
    break;
    case "animação":
      console.log("livre para todas as idades")
    break;
    default:
      console.log("Você não pode assistir ao filme");
  }