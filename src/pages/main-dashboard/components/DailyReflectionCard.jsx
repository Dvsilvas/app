import React, { useState } from 'react';

const DailyReflectionCard = ({ reflection }) => {
  const [showSupport, setShowSupport] = useState(false);

  if (!reflection) return <div style={{ padding: '40px', textAlign: 'center' }}>Share your heart to begin...</div>;

  return (
    <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', color: '#1a202c' }}>
      <div style={{ padding: '24px' }}>
        
        {/* 1. THE SEAM (ALWAYS VISIBLE) */}
        <h4 style={{ color: '#3182ce', fontWeight: 'bold', fontSize: '1rem' }}>THE SEAM: BIBLICAL VERSES</h4>
        <div style={{ marginBottom: '24px', fontStyle: 'italic', color: '#4a5568', backgroundColor: '#f0f7ff', padding: '15px', borderRadius: '8px' }}>
          {reflection.verses}
        </div>

        {/* 2. THE MAP (ALWAYS VISIBLE) */}
        <h4 style={{ color: '#4a5568', fontWeight: 'bold', fontSize: '1rem' }}>THE MAP: BIBLICAL NARRATIVE</h4>
        <div style={{ marginBottom: '24px', lineHeight: '1.7', color: '#2d3748' }}>
          {reflection.story}
        </div>

        {/* 3. THE FUEL (ALWAYS VISIBLE - THE MEAT) */}
        <h4 style={{ color: '#d53f8c', fontWeight: 'bold', fontSize: '1.1rem' }}>THE FUEL: WORDS OF ENCOURAGEMENT</h4>
        <div style={{ marginBottom: '24px', lineHeight: '1.8', whiteSpace: 'pre-line', fontSize: '1.1rem', color: '#1a202c' }}>
          {reflection.fuel}
        </div>

        <hr style={{ margin: '24px 0', borderTop: '1px solid #edf2f7' }} />

        {/* TOGGLE BUTTON */}
        <button 
          onClick={() => setShowSupport(!showSupport)}
          style={{ width: '100%', padding: '12px', background: '#edf2f7', border: '1px solid #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {showSupport ? "↑ HIDE ADDITIONAL SUPPORT" : "↓ SHOW FOOTSTEPS & SOUL-ANCHOR"}
        </button>

        {/* COLLAPSIBLE SUPPORT (4 & 5) */}
        {showSupport && (
          <div style={{ marginTop: '24px' }}>
            <h4 style={{ color: '#2d3748', fontWeight: 'bold' }}>THE FOOTSTEPS</h4>
            <ul style={{ paddingLeft: '20px', marginBottom: '24px' }}>
              {reflection.footsteps?.map((s, i) => <li key={i} style={{marginBottom: '10px', color: '#4a5568'}}>{s}</li>)}
            </ul>
            
            <h4 style={{ color: '#2d3748', fontWeight: 'bold' }}>THE SOUL-ANCHOR</h4>
            <ul style={{ paddingLeft: '20px', fontStyle: 'italic' }}>
              {reflection.soul_anchor?.map((a, i) => <li key={i} style={{marginBottom: '10px', color: '#4a5568'}}>{a}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyReflectionCard;