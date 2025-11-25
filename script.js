// --- 1. DATOS ESTÁTICOS DE TASAS DE CAMBIO (AJUSTADO BCV 39.50 VES por USD) ---
// Tasas basadas en 1 USD
const rates = {
    USD: 1.0,   // Dólar Estadounidense
    EUR: 0.93,  // Euro
    GBP: 0.81,  // Libra Esterlina
    JPY: 156.45,// Yen Japonés
    CAD: 1.36,  // Dólar Canadiense
    MXN: 16.63, // Peso Mexicano
    COP: 3950.0,// Peso Colombiano
    ARS: 880.0, // Peso Argentino
    BRL: 5.15,  // Real Brasileño
    VES: 241.46,  // Bolívar Soberano (VES/Bs.) - Tasa referencial oficial BCV
};

const currencyNames = {
    USD: 'Dólar (USD)',
    EUR: 'Euro (EUR)',
    GBP: 'Libra Esterlina (GBP)',
    JPY: 'Yen Japonés (JPY)',
    CAD: 'Dólar Canadiense (CAD)',
    MXN: 'Peso Mexicano (MXN)',
    COP: 'Peso Colombiano (COP)',
    ARS: 'Peso Argentino (ARS)',
    BRL: 'Real Brasileño (BRL)',
    VES: 'Bolívar Soberano (Bs.)'
};

// --- 2. SELECTORES DEL DOM ---
const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const convertButton = document.getElementById('convert-button');
const swapButton = document.getElementById('swap');
const resultParagraph = document.getElementById('result');

// --- 3. FUNCIONES DE LÓGICA ---

// Función para poblar los selectores con las monedas disponibles
function populateCurrencies() {
    const currencyKeys = Object.keys(rates);

    currencyKeys.forEach(currency => {
        // Opción para el selector "De"
        const optionFrom = document.createElement('option');
        optionFrom.value = currency;
        optionFrom.textContent = currencyNames[currency];
        fromCurrencySelect.appendChild(optionFrom);

        // Opción para el selector "A"
        const optionTo = document.createElement('option');
        optionTo.value = currency;
        optionTo.textContent = currencyNames[currency];
        toCurrencySelect.appendChild(optionTo);
    });
    
    // Establecer valores predeterminados
    fromCurrencySelect.value = 'USD';
    toCurrencySelect.value = 'VES'; 
}

// Función principal de conversión
function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    // Validar el monto
    if (isNaN(amount) || amount <= 0) {
        resultParagraph.textContent = 'Por favor, ingrese un monto válido.';
        return;
    }

    // 1. Convertir la moneda de origen a USD (base)
    const amountInUSD = amount / rates[fromCurrency];

    // 2. Convertir de USD a la moneda de destino
    const convertedAmount = amountInUSD * rates[toCurrency];

    // Formatear el resultado
    let decimals = 2;
    // Usar más decimales para monedas con tasas muy altas o bajas para mantener precisión
    if (toCurrency === 'VES' || toCurrency === 'JPY' || toCurrency === 'COP') {
        decimals = 3; 
    }
    
    const formattedAmount = convertedAmount.toFixed(decimals);
    
    // Mostrar el resultado
    resultParagraph.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${formattedAmount} ${toCurrency}`;
}

// Función para intercambiar las monedas seleccionadas
function swapCurrencies() {
    const temp = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = temp;
    
    // Ejecutar la conversión inmediatamente después del intercambio
    convertCurrency(); 
}

// --- 4. ASIGNACIÓN DE EVENTOS ---
document.addEventListener('DOMContentLoaded', populateCurrencies);

convertButton.addEventListener('click', convertCurrency);

swapButton.addEventListener('click', swapCurrencies);

// Opcional: Ejecutar conversión al presionar Enter o cambiar el monto/selectores
amountInput.addEventListener('input', convertCurrency);
fromCurrencySelect.addEventListener('change', convertCurrency);
toCurrencySelect.addEventListener('change', convertCurrency);

// Ejecutar la conversión inicial al cargar la página
document.addEventListener('DOMContentLoaded', convertCurrency);