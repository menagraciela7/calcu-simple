// Selecciona el elemento de la pantalla de la calculadora usando su ID
const displayElement = document.getElementById('display');

// Función flecha para agregar números a la pantalla
const appendNumber = (number) => {
    // Agrega el número presionado al valor actual del display
    displayElement.value += number;
};

// Función flecha para agregar operadores a la operación
const appendOperator = (operator) => {
    // Agrega el operador al display
    displayElement.value += operator;
};

// Función flecha para limpiar toda la pantalla
const clearDisplay = () => {
    // Restablece el valor del display a una cadena vacía
    displayElement.value = '';
};

// Función flecha para calcular el resultado final
const calculate = () => {
    try {
        // eval() toma la cadena de texto y ejecuta la operación matemática. 
        // Se usa try/catch por si el usuario ingresa una operación inválida.
        displayElement.value = eval(displayElement.value);
    } catch (error) {
        // Si hay un error (como dividir entre cero), muestra un mensaje de error
        displayElement.value = 'Error';
    }
};
