import { useState } from 'react';

const TechnologyCard = ({ 
  id, 
  name, 
  details, 
  state, 
  type,
  onToggle = () => {},
  note = "", 
  onNoteChange = () => {},
  onOpen = () => {},
  onDelete = () => {},
  onDuplicate = () => {}
}) => {
  const [editingNote, setEditingNote] = useState(false);

  const getStateDetails = () => {
    const stateDetails = {
      'not-started': { 
        label: 'Не начато', 
        symbol: '⭕', 
        tint: '#a78bfa',
        bg: '#f5f3ff',
        text: '#7c3aed'
      },
      'in-progress': { 
        label: 'В процессе', 
        symbol: '🔄', 
        tint: '#8b5cf6',
        bg: '#ede9fe',
        text: '#6d28d9'
      },
      'completed': { 
        label: 'Завершено', 
        symbol: '✅', 
        tint: '#7c3aed',
        bg: '#e0e7ff',
        text: '#5b21b6'
      }
    };
    return stateDetails[state] || stateDetails['not-started'];
  };

  const stateDetails = getStateDetails();

  const handleStateClick = (e) => {
    e.stopPropagation();
    onToggle();
  };

  const handleDeleteAction = (e) => {
    e.stopPropagation();
    if (window.confirm(`Удалить технологию "${name}"?`)) {
      onDelete(id);
    }
  };

  const handleCopyAction = (e) => {
    e.stopPropagation();
    onDuplicate(id);
  };

  const handleNoteUpdate = (e) => {
    onNoteChange(e.target.value);
  };

  const handleNoteClick = (e) => {
    e.stopPropagation();
    setEditingNote(true);
  };

  const handleOpenDetails = (e) => {
    e.stopPropagation();
    onOpen();
  };

  return (
    <div 
      className="technology-card"
      style={{ 
        border: '1px solid rgba(124, 58, 237, 0.1)',
        borderRadius: '16px',
        padding: '1.5rem',
        position: 'relative',
        transition: 'all 0.3s ease',
        borderLeft: `6px solid ${stateDetails.tint}`,
        backgroundColor: 'white',
        boxShadow: '0 4px 12px rgba(124, 58, 237, 0.08)',
        overflow: 'hidden'
      }}
    >
      {/* Градиентный верхний угол */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '60px',
        height: '60px',
        background: `linear-gradient(135deg, ${stateDetails.tint}20, transparent)`,
        borderBottomLeftRadius: '16px'
      }} />
      
      {/* Кнопки действий */}
      <div style={{ 
        position: 'absolute', 
        top: '0.75rem', 
        right: '0.75rem', 
        display: 'flex', 
        gap: '0.5rem',
        zIndex: 2 
      }}>
        <button 
          onClick={handleCopyAction}
          title="Дублировать"
          style={{
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            cursor: 'pointer',
            fontSize: '1rem',
            padding: '0.4rem',
            borderRadius: '8px',
            color: '#8b5cf6',
            minWidth: '32px',
            minHeight: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          📋
        </button>
        <button 
          onClick={handleDeleteAction}
          title="Удалить"
          style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            cursor: 'pointer',
            fontSize: '1rem',
            padding: '0.4rem',
            borderRadius: '8px',
            color: '#ef4444',
            minWidth: '32px',
            minHeight: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          🗑️
        </button>
      </div>

      {/* Заголовок */}
      <h3 style={{ 
        margin: '0 0 0.75rem 0', 
        paddingRight: '4.5rem',
        color: '#1f2937',
        fontSize: '1.25rem',
        fontWeight: '700',
        lineHeight: '1.4'
      }}>{name}</h3>
      
      {/* Описание */}
      <p style={{ 
        color: '#6b7280', 
        margin: '0 0 1.25rem 0',
        fontSize: '0.95rem',
        lineHeight: '1.6'
      }}>{details}</p>
      
      {/* Категория */}
      <div style={{ 
        display: 'inline-flex',
        alignItems: 'center',
        backgroundColor: 'rgba(167, 139, 250, 0.1)',
        padding: '0.375rem 0.875rem',
        borderRadius: '20px',
        fontSize: '0.8rem',
        marginBottom: '1.25rem',
        color: '#7c3aed',
        fontWeight: '600',
        border: '1px solid rgba(167, 139, 250, 0.3)'
      }}>
        <span style={{ marginRight: '0.375rem' }}>🏷️</span>
        {type}
      </div>

      {/* Статус - ИСПРАВЛЕННЫЙ (не выходит за пределы) */}
      <div 
        onClick={handleStateClick}
        style={{ 
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          padding: '0.875rem',
          borderRadius: '12px',
          backgroundColor: stateDetails.bg,
          color: stateDetails.text,
          border: `2px solid ${stateDetails.tint}`,
          marginBottom: '1.25rem',
          fontSize: '0.95rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s',
          overflow: 'hidden',
          wordWrap: 'break-word',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '0.5rem',
          marginBottom: '0.25rem'
        }}>
          <span style={{ fontSize: '1.1rem' }}>{stateDetails.symbol}</span>
          <span style={{ 
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>{stateDetails.label}</span>
        </div>
        <div style={{ 
          fontSize: '0.75rem', 
          color: '#6b7280',
          textAlign: 'center',
          opacity: 0.8
        }}>
          Кликните для смены статуса
        </div>
      </div>

      {/* Заметка */}
      <div 
        className="field"
        onClick={handleNoteClick}
        style={{ marginTop: '1rem' }}
      >
        <label style={{ 
          display: 'block', 
          marginBottom: '0.5rem', 
          fontWeight: '600',
          color: '#4b5563',
          fontSize: '0.9rem'
        }}>
          📝 Заметка
        </label>
        {editingNote ? (
          <textarea
            value={note}
            onChange={handleNoteUpdate}
            onBlur={() => setEditingNote(false)}
            placeholder="Добавьте заметку..."
            rows={2}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #e5e7eb',
              borderRadius: '10px',
              fontSize: '0.9rem',
              backgroundColor: '#faf5ff',
              transition: 'all 0.2s',
              resize: 'vertical'
            }}
            autoFocus
          />
        ) : (
          <div 
            style={{
              padding: '0.75rem',
              border: '2px solid #e5e7eb',
              borderRadius: '10px',
              backgroundColor: note ? '#faf5ff' : '#f9fafb',
              minHeight: '44px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              color: note ? '#374151' : '#9ca3af',
              transition: 'all 0.2s'
            }}
          >
            {note || <span>Кликните, чтобы добавить заметку...</span>}
          </div>
        )}
      </div>

      {/* Кнопка подробнее */}
      <div style={{ marginTop: '1.25rem' }}>
        <button 
          onClick={handleOpenDetails}
          style={{
            width: '100%',
            padding: '0.875rem',
            background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
          }}
        >
          <span>🔍</span>
          Подробнее / Редактировать
        </button>
      </div>
    </div>
  );
};

export default TechnologyCard;