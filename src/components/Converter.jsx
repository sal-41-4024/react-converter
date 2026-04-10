import { useState } from 'react';
import './Converter.css'

function Converter() {
  const [colorCode, setColorCode] = useState('#9921ff');
  const [backgroundColor, setBackgroundColor] = useState('#9921ff');
  const [isValid, setIsValid] = useState(true);
  const [rgbColor, setRgbColor] = useState('rgb(153, 33, 255)');

  const handleInput = (e) => {
    const value = e.target.value;
    setColorCode(value);

    if (value.length === 7 && value.startsWith('#')) {
      const hexRegex = /^#([0-9A-Fa-f]{6})$/;
      if (hexRegex.test(value)) {
        const r = parseInt(value.substr(1, 2), 16);
        const g = parseInt(value.substr(3, 2), 16);
        const b = parseInt(value.substr(5, 2), 16);
        const rgbString = `rgb(${r}, ${g}, ${b})`;
        setRgbColor(rgbString);
        setBackgroundColor(value);
        setIsValid(true);
        return;
      }
    }
    setIsValid(false);
  };

  return (
    <div className="converter"
      style={{
        backgroundColor: isValid ? backgroundColor : '#9921ff'
      }}
    >
      <label className="label">
        <input
          type="text"
          className={`input-field ${!isValid ? 'error' : ''}`}
          placeholder="Введите код цвета..."
          value={colorCode}
          onChange={handleInput}
        />
        <span className={`result ${!isValid ? 'error' : ''}`}>
          {isValid ? rgbColor : 'Ошибка!'}
        </span>
      </label>
    </div>
  );
}

export default Converter;