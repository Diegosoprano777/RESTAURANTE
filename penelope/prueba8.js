let dia = 7;
let diaSemana;

switch (dia) {
  case 1:
    diaSemana = "Lunes";
    break;
  case 2:
    diaSemana = "Martes";
    break;
  case 3:
    diaSemana = "Miércoles";
    break;
  case 4:
    diaSemana = "Jueves";
    break;
  case 5:
    diaSemana = "Viernes";
    break;
  case 6:
    diaSemana = "Sábado";
    break;
  case 7:
    diaSemana = "Domingo";
    break;
  default:
    diaSemana = "Día no válido";
    break;
}

console.log("El día de la semana es: " + diaSemana);
