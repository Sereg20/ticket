import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

// Хелпер для генерации случайной строки (имитация хеша)
const generateFakeHash = (length) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return btoa(result);
};

// Компонент для ваших иконок из файлов
const TransportIcons = () => (
  <div style={{
    display: 'flex', 
    justifyContent: 'center', 
    gap: '12px', 
    margin: '15px 0'
  }}>
    <img src="/icon1.png" alt="bus" style={{ height: '30px', width: 'auto' }} />
    <img src="/icon2.png" alt="trolley" style={{ height: '30px', width: 'auto' }} />
    <img src="/icon3.png" alt="electro" style={{ height: '30px', width: 'auto' }} />
    <img src="/icon4.png" alt="tram" style={{ height: '30px', width: 'auto' }} />
  </div>
);

const TicketApp = () => {
  const [vehicleId, setVehicleId] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [ticketData] = useState({
    ticketNum: 'ES' + Math.floor(Math.random() * 900000000 + 100000000),
    time: new Date()
  });

  const generateQrString = () => {
    const hash = generateFakeHash(40);
    const isoTime = ticketData.time.toISOString();
    const raw = `${hash};ES;${ticketData.ticketNum.replace('ES','')};${isoTime};${vehicleId || '0102599'};`;
    return btoa(raw);
  };

  const styles = {
    container: { backgroundColor: '#000', height: '100vh', padding: '10px', color: '#fff', fontFamily: 'sans-serif', position: 'relative' },
    appHeader: { display: 'flex', alignItems: 'center', marginBottom: '15px', padding: '10px 0' },
    backBtn: { fontSize: '24px', marginRight: '15px', background: 'none', border: 'none', color: '#fff' },
    headerTitle: { fontSize: '20px', fontWeight: 'bold' },
    card: { backgroundColor: '#fff', borderRadius: '12px', color: '#333', padding: '0 20px 20px 20px', position: 'relative', overflow: 'hidden' },
    cardTopRed: { backgroundColor: '#00d569', margin: '0 -20px 15px -20px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    cardTextCenter: { textAlign: 'center', marginTop: '10px' },
    minsk: { fontWeight: 'bold', fontSize: '16px' },
    subtext: { fontSize: '12px', color: '#888' },
    qrContainer: { display: 'flex', justifyContent: 'center', margin: '15px 0' },
    routeInfo: { textAlign: 'center', fontSize: '13px', borderBottom: '1px solid #eee', paddingBottom: '15px', lineHeight: '1.4' },
    detailsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' },
    label: { color: '#999', fontSize: '12px', marginBottom: '4px' },
    value: {fontSize: '16px' },
    // Специальный стиль для подчеркнутого номера ТС
    underlinedValue: { fontSize: '16px', textDecoration: 'underline' },
    priceSection: { textAlign: 'center', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' },
    price: { fontSize: '36px' },
    // Уменьшенный стиль для BYN
    currency: { fontSize: '26px'},
    buyBtn: { position: 'absolute', bottom: '30px', right: '20px', backgroundColor: '#007bff', color: '#fff', border: 'none', padding: '15px 25px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
    modal: { backgroundColor: '#fff', padding: '25px', borderRadius: '12px', color: '#000', textAlign: 'center', width: '85%' },
    input: { padding: '12px', width: '100%', marginBottom: '15px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '8px' }
  };

  if (isModalOpen) {
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modal}>
          <h3 style={{marginBottom: '15px'}}>Настройка ТС</h3>
          <input 
            type="text" 
            placeholder="Номер ТС (напр. 0102599)" 
            onChange={(e) => setVehicleId(e.target.value)}
            style={styles.input}
          />
          <button 
            onClick={() => setIsModalOpen(false)} 
            style={{...styles.input, backgroundColor: '#d32f2f', color: '#fff', border: 'none', fontWeight: 'bold'}}
          >
            Открыть билет
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.appHeader}>
        <button style={styles.backBtn}>&lsaquo;</button>
        <div style={styles.headerTitle}>Билеты</div>
      </div>
      
      <div style={styles.card}>
        <div style={styles.cardTopRed}>
            <div style={{display: 'flex', gap: '8px'}}>
                <div style={{width: '10px', height: '10px', backgroundColor: '#fff', borderRadius: '50%'}}></div>
                <div style={{width: '10px', height: '10px', backgroundColor: '#fff', borderRadius: '50%', opacity: 0.5}}></div>
                <div style={{width: '10px', height: '10px', backgroundColor: '#fff', borderRadius: '50%', opacity: 0.2}}></div>
            </div>
        </div>
        
        <div style={styles.cardTextCenter}>
            <div style={styles.minsk}>Минск</div>
            <div style={styles.subtext}>Государственное предприятие "Минсктранс"</div>
        </div>

        <div style={styles.qrContainer}>
          <QRCodeCanvas value={generateQrString()} size={200} level="M" />
        </div>

        <TransportIcons />

        <div style={styles.routeInfo}>
          Рег.знак: 8908 АН А_№113с (ДС "Уручье-4" - РНПЦ Онкологии).
        </div>

        <div style={styles.detailsGrid}>
          <div>
            <div style={styles.label}>Номер ТС</div>
            {/* ПОДЧЕРКНУТОЕ ЗНАЧЕНИЕ */}
            <div style={styles.underlinedValue}>{vehicleId || '0102599'}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={styles.label}>Номер билета</div>
            <div style={styles.value}>{ticketData.ticketNum}</div>
          </div>
          <div>
            <div style={styles.label}>Дата покупки</div>
            <div style={styles.value}>{ticketData.time.toLocaleDateString('ru-RU')}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={styles.label}>Время</div>
            <div style={styles.value}>
                {ticketData.time.toLocaleTimeString('ru-RU', { hour12: false })}
            </div>
          </div>
        </div>

        <div style={styles.priceSection}>
          {/* ЦЕНА И ВАЛЮТА РАЗНОГО РАЗМЕРА */}
          <div style={styles.price}>
            0,95 <span style={styles.currency}>BYN</span>
          </div>
          <div style={styles.label}>Разовый</div>
        </div>
      </div>

      <button style={styles.buyBtn}>
        <span style={{fontSize: '24px', marginRight: '8px'}}>+</span> Купить
      </button>
    </div>
  );
};

export default TicketApp;