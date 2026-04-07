// calculator.js - Pure JS calculator logic

/**
 * Evaluates basic arithmetic expression like '10 + 5 * 2'
 * Supports +, -, *, /, parentheses minimally
 * @param {string} expression - Math expression string
 * @returns {number} result
 */
export function evaluate(expression) {
  try {
    // Simple safe eval for basic calculator (production: use math.js or parser)
    // Remove spaces
    expression = expression.replace(/\s/g, '');
    
    // Basic validation
    if (!expression || !/^[0-9+\-*/(). ]+$/.test(expression)) {
      throw new Error('Invalid expression');
    }
    
    // Use Function constructor for safe eval (no direct eval)
    const fn = new Function('return ' + expression);
    const result = fn();
    
    if (isNaN(result) || !isFinite(result)) {
      throw new Error('Invalid calculation');
    }
    
    return parseFloat(result.toPrecision(12)); // Avoid floating point precision issues
  } catch (error) {
    throw new Error('Error in calculation');
  }
}

/**
 * Adds number/operator to display
 * @param {string} currentDisplay 
 * @param {string} input 
 * @returns {string} new display
 */
export function appendToDisplay(currentDisplay, input) {
  // Prevent multiple operators in row, too long input
  if (currentDisplay.length >= 20) return currentDisplay;
  
  const lastChar = currentDisplay.slice(-1);
  const operators = '+-*/';
  
  if (operators.includes(input) && operators.includes(lastChar)) {
    return currentDisplay.slice(0, -1) + input; // Replace last operator
  }
  
  return currentDisplay + input;
}

/**
 * Clears display
 * @returns {string} ''
 */
export function clear() {
  return '';
}

/**
 * Deletes last character
 * @param {string} display 
 * @returns {string} display.slice(0, -1)
 */
export function backspace(display) {
  return display.slice(0, -1);
}

