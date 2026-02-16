const display = document.getElementById("display"); //ponemos el display en una variable para usarlo luego

const buttons = document.querySelectorAll("button"); //seleccionamos todos los botones y los ponemos en una variable para usarlo

buttons.forEach((item) => {
  item.onclick = () => {
    if (item.id == "clear") {
      display.innerText = ""; //si el id del boton es clear, el display se vacia
    } else if (item.id == "backspace") {
      let string = display.innerText.toString(); //si el id del boton es backspace, se borra el ultimo caracter del display
    display.innerText = string.slice(0,string.length-1)
    } else if (display.innerText != "" && item.id == "equal") {
      display.innerText = eval(display.innerText); //si el id del boton es equal, se evalua la expresion del display y se muestra el resultado
    }else if (display.innerText == "" && item.id == "equal") {
        display.innerText = "Null" //si el id del boton es equal y el display esta vacio, se muestra null
        setTimeout(() => (display.innerText = ""), 2000); //despues de 2 segundos se vacia el display

    }else{
        display.innerText += item.id; //si el id del boton no es clear, backspace o equal, se agrega el id del boton al display
    }
  };
});


const themeToggleBtn = document.querySelector(".theme-toggle"); 
const calculator = document.querySelector(".calculator");


let isDark = true;
themeToggleBtn.onclick = () =>{
calculator.classList.toggle("dark");
themeToggleBtn.classList.toggle("active") 
isDark = ! isDark//al hacer click en el boton de cambiar tema, se cambia la clase del calculadora a dark o light
}