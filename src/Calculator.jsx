import React, { useState, useEffect } from 'react';
import { evaluate, appendToDisplay, clear, backspace } from './calculator.js';
import './calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [result, setResult] = useState('');

  const handleButtonClick = (value) => {
    try {
      if (value === '=') {
        if (display === '0') return;
        const res = evaluate(display);
        setResult(`= ${res}`);
        setDisplay(res.toString());
      } else if (value === 'C') {
        setDisplay(clear());
        setResult('');
      } else if (value === '⌫') {
        setDisplay(backspace(display === '0' ? '0' : display));
        setResult('');
      } else {
        const newDisplay = display === '0' ? value : appendToDisplay(display, value);
        setDisplay(newDisplay);
        setResult('');
      }
    } catch (error) {
      setDisplay('Error');
      setResult('');
      setTimeout(() => setDisplay('0'), 1500);
    }
  };

  const buttons = [
    ['C', '⌫', '/', '*'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '.', '='],
  ];

  return (
    <div className="calculator">
      <div className="display">
        <div className="display-input">{display}</div>
        <div className="display-result">{result}</div>
      </div>
      <div className="buttons">
        {buttons.map((row, rowIndex) => (
          <div key={rowIndex} className="button-row">
            {row.map((btn) => (
              <button
                key={btn}
                className={`btn ${btn === '=' ? 'equals' : ''} ${['+', '-', '*', '/', '='].includes(btn) ? 'operator' : ''}`}
                onClick={() => handleButtonClick(btn)}
              >
                {btn}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calculator;

