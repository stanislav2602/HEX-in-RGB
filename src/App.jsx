import React, { useState } from 'react';
import './App.css';

function App() {
  const [hex, setHex] = useState('');
  const [rgb, setRgb] = useState(null);
  const [error, setError] = useState(false);
  const [bgColor, setBgColor] = useState('#f0f2f5');

  const isValidHex = (value) => {
    return /^#[0-9A-Fa-f]{6}$/.test(value);
  };

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  const handleInput = (e) => {
    let value = e.target.value;
    
    value = value.replace(/\s/g, '');
    if (value.startsWith('#')) {
      value = value.slice(1);
    }
    
    if (value.length > 6) {
      value = value.slice(0, 6);
    }
    
    setHex(value);
    setError(false);
    setRgb(null);
    
    if (value.length === 6) {
      const fullHex = '#' + value;
      
      if (isValidHex(fullHex)) {
        const { r, g, b } = hexToRgb(fullHex);
        setRgb({ r, g, b });
        setBgColor(fullHex);
        setError(false);
      } else {
        setError(true);
        setBgColor('#f0f2f5');
      }
    } else {
      setBgColor('#f0f2f5');
    }
  };

  return (
    <div className="app" style={{ backgroundColor: bgColor }}>
      <div className="card">
        <h1>🎨 HEX → RGB</h1>
        <p className="subtitle">Введите код цвета с # (7 символов)</p>
        
        <div className="input-group">
          <label>HEX-код</label>
          <div className="input-wrapper">
            <span className="hash">#</span>
            <input
              type="text"
              value={hex}
              onChange={handleInput}
              placeholder="FFFFFF"
              maxLength="6"
              autoFocus
            />
          </div>
        </div>

        <div className="status">
          {hex.length === 6 ? (
            error ? (
              <div className="error">⛔ Ошибка: неверный формат HEX</div>
            ) : rgb ? (
              <div className="success">
                ✅ HEX #{hex.toUpperCase()} → rgb({rgb.r}, {rgb.g}, {rgb.b})
              </div>
            ) : null
          ) : hex.length > 0 ? (
            <div className="info">⌨️ Введите 7 символов (включая #) ...</div>
          ) : (
            <div className="info">💡 Ожидание ввода...</div>
          )}
        </div>

        <div 
          className="preview"
          style={{ 
            backgroundColor: rgb ? bgColor : '#e2e8f0',
            border: rgb ? '2px solid transparent' : '2px dashed #cbd5e1'
          }}
        >
          {rgb ? (
            <span style={{ color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
              rgb({rgb.r}, {rgb.g}, {rgb.b})
            </span>
          ) : (
            <span style={{ color: '#475569' }}>Цвет фона</span>
          )}
        </div>

        <div className="footer">
          ✓ Автоматическая проверка после 7-го символа
        </div>
      </div>
    </div>
  );
}

export default App;