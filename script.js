// Configuración de donaciones
const GOAL_AMOUNT = 2000;
let currentAmount = 0; // Aquí puedes actualizar el monto actual recaudado

// Función para actualizar la barra de progreso
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentAmountElement = document.getElementById('currentAmount');
    const remainingElement = document.getElementById('remaining');
    
    const percentage = (currentAmount / GOAL_AMOUNT) * 100;
    const remaining = GOAL_AMOUNT - currentAmount;
    
    progressFill.style.width = `${Math.min(percentage, 100)}%`;
    currentAmountElement.textContent = `$${currentAmount.toLocaleString()}`;
    remainingElement.textContent = `$${remaining.toLocaleString()}`;
    
    // Cambiar color si se alcanza el objetivo
    if (currentAmount >= GOAL_AMOUNT) {
        progressFill.style.background = 'linear-gradient(90deg, #28a745, #20c997)';
        remainingElement.textContent = '¡Objetivo alcanzado!';
        remainingElement.style.color = '#28a745';
    }
}

// Función para simular una donación (para pruebas)
function simulateDonation(amount) {
    currentAmount += amount;
    updateProgress();
    
    // Guardar en localStorage para persistencia
    localStorage.setItem('currentAmount', currentAmount);
}

// Cargar monto actual desde localStorage
function loadCurrentAmount() {
    const saved = localStorage.getItem('currentAmount');
    if (saved) {
        currentAmount = parseFloat(saved);
    }
    updateProgress();
}

// Función para actualizar manualmente el monto (para el administrador)
function updateCurrentAmount(newAmount) {
    currentAmount = newAmount;
    updateProgress();
    localStorage.setItem('currentAmount', currentAmount);
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    loadCurrentAmount();
    
    // Agregar evento al botón de donación para tracking
    const donateBtn = document.querySelector('.donate-btn');
    donateBtn.addEventListener('click', function() {
        // Aquí podrías agregar analytics o tracking
        console.log('Usuario hizo clic en donar');
    });
});

// Función global para que puedas actualizar el monto desde la consola del navegador
// Ejemplo de uso: updateDonationAmount(150) para agregar $150 al total
window.updateDonationAmount = function(amount) {
    simulateDonation(amount);
    console.log(`Donación de $${amount} agregada. Total actual: $${currentAmount}`);
};

// Función para resetear el contador (solo para pruebas)
window.resetDonations = function() {
    currentAmount = 0;
    updateProgress();
    localStorage.removeItem('currentAmount');
    console.log('Contador de donaciones reseteado');
};