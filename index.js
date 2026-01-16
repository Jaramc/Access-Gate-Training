let name = "";    
let age = 0;      
let role = "";    
let clock = 0;     
let rules = false;
let decision = "";

function processCheckin(event) {
    event.preventDefault();
    
    name = document.getElementById('nombre').value.trim();
    age = parseInt(document.getElementById('edad').value);
    role = document.getElementById('rol').value;
    rules = document.getElementById('reglas').checked;
    clock = parseInt(document.getElementById('horas').value);
    
    if (name.length < 3) {
        alert('Nombre debe ser de tres caracteres o mas');
        return;
    }
    
    if (age <= 0) {
        alert('The age must be a positive number');
        return;
    }
    
    if (role !== 'coder' && role !== 'tutor' && role !== 'visitor') {
        alert('Datos invalidos');
        return;
    }
    
    if (clock < 1 || clock > 12) { 
        alert('Hours must be between 1 and 12');
        return;
    }
    
    console.log('El sistema esta procesando el check-in.');
    
    let datos = {
        nombre: name,
        edad: age,
        rol: role,
        hora: clock
    };
    console.log(datos);
    
    let puntaje = 0;
    
    if (clock < 2) puntaje += 1;
    if (role == 'visitor') puntaje += 1;
    if (age >= 18 && age <= 20) puntaje += 1; 
    if (role == 'coder') puntaje -= 1;
    if (clock >= 4) puntaje -= 1;
    
    puntaje = Math.max(0, puntaje);
    console.log(puntaje);
    
    if (age < 18) {
        console.log("El usuario no es mayor de edad");
    }
    
    if (rules === false) {
        console.log('El usuario no aceptó las reglas');
    }
    
    const riesgo = 2;
    if (puntaje >= riesgo) decision = 'REVIEW';
    else decision = 'ALLOW';
    
    if (age < 18 || rules === false) {
        decision = 'DENY';
    }
    
    console.log(`Puntaje de riesgo ${puntaje}`);
    console.log(`Generando decisión ${decision}`);
    
    showResult(decision, puntaje);
}

function showResult(decision, puntaje) {
    const resultDiv = document.getElementById('resultado');
    const decisionDiv = document.getElementById('decision');
    const puntajeDiv = document.getElementById('puntaje');
    const mensajeDiv = document.getElementById('mensaje');
    
    decisionDiv.textContent = 'Decision: ' + decision;
    puntajeDiv.textContent = 'Risk Score: ' + puntaje;
    
    let mensaje = '';
    if (decision === 'DENY') {
        mensaje = 'Access denied. User does not meet requirements.';
    } else if (decision === 'REVIEW') {
        mensaje = 'Access requires manual review due to risk factors.';
    } else {
        mensaje = 'Access granted. Welcome to the laboratory!';
    }
    
    mensajeDiv.textContent = mensaje;
    
    resultDiv.classList.remove('allow', 'review', 'deny');
    if (decision === 'ALLOW') {
        resultDiv.classList.add('allow');
    } else if (decision === 'REVIEW') {
        resultDiv.classList.add('review');
    } else {
        resultDiv.classList.add('deny');
    }
    
    resultDiv.style.display = 'block';
}

function resetForm() {
    document.getElementById('checkinForm').reset();
    document.getElementById('resultado').style.display = 'none';
}

document.getElementById('checkinForm').addEventListener('submit', processCheckin);
document.getElementById('resetBtn').addEventListener('click', resetForm);

console.log('Access Control System loaded');




