import { useState } from 'react';
import Modal from '../shared/ui/Modal';

const QuickActions = ({ 
  onMarkAllCompleted, 
  onResetAll, 
  onRandomSelect, 
  technologies,
  onShuffleOrder,
  onAddTechnology
}) => {
  const [lastActionMessage, setLastActionMessage] = useState(null);
  const [exportModalVisible, setExportModalVisible] = useState(false);

  const actionData = {
    completedCount: technologies.filter(item => item.status === 'completed').length,
    pendingCount: technologies.filter(item => item.status === 'not-started').length,
    inProgressCount: technologies.filter(item => item.status === 'in-progress').length
  };

  const actionsList = {
    markAllCompleted: {
      action: () => {
        onMarkAllCompleted();
        showMessage('🎉 Все технологии завершены!');
      },
      text: 'Завершить все',
      icon: '✅',
      color: '#10b981',
      disabled: actionData.completedCount === technologies.length
    },
    resetAll: {
      action: () => {
        onResetAll();
        showMessage('🔄 Все статусы сброшены!');
      },
      text: 'Сбросить все',
      icon: '🔄',
      color: '#ef4444',
      disabled: actionData.pendingCount === technologies.length
    },
    randomSelect: {
      action: () => {
        onRandomSelect();
        showMessage('🎲 Случайная технология выбрана!');
      },
      text: 'Случайная',
      icon: '🎲',
      color: '#8b5cf6',
      disabled: actionData.pendingCount === 0
    },
    shuffleOrder: {
      action: () => {
        onShuffleOrder();
        showMessage('🔀 Порядок изменен!');
      },
      text: 'Перемешать',
      icon: '🔀',
      color: '#7c3aed',
      disabled: false
    },
    addTechnology: {
      action: () => {
        onAddTechnology();
        showMessage('➕ Технология добавлена!');
      },
      text: 'Добавить',
      icon: '➕',
      color: '#a78bfa',
      disabled: false
    }
  };

  const showMessage = (message) => {
    setLastActionMessage(message);
    setTimeout(() => setLastActionMessage(null), 2000);
  };

  const exportData = () => {
    const exportContent = {
      exportDate: new Date().toISOString(),
      items: technologies
    };
    const dataString = JSON.stringify(exportContent, null, 2);
    
    const blob = new Blob([dataString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tech-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setExportModalVisible(true);
  };

  return (
    <div className="quick-actions card">
      <div className="quick-actions-header" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1.25rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h3 className="section-title" style={{ margin: 0 }}>⚡ Быстрые действия</h3>
        <div className="action-stats" style={{ 
          display: 'flex', 
          gap: '1rem',
          fontSize: '0.9rem',
          background: 'rgba(124, 58, 237, 0.05)',
          padding: '0.5rem 1rem',
          borderRadius: '12px',
          border: '1px solid rgba(124, 58, 237, 0.1)'
        }}>
          <span style={{ color: '#10b981', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ fontSize: '1.1rem' }}>✅</span> {actionData.completedCount}
          </span>
          <span style={{ color: '#f59e0b', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ fontSize: '1.1rem' }}>🔄</span> {actionData.inProgressCount}
          </span>
          <span style={{ color: '#ef4444', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ fontSize: '1.1rem' }}>⭕</span> {actionData.pendingCount}
          </span>
        </div>
      </div>

      {lastActionMessage && (
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
          color: 'white',
          padding: '0.875rem',
          borderRadius: '12px',
          marginBottom: '1.25rem',
          textAlign: 'center',
          animation: 'fadeIn 0.3s ease',
          fontWeight: '600',
          boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
        }}>
          {lastActionMessage}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '0.875rem',
        marginTop: '1rem'
      }}>
        {Object.entries(actionsList).map(([key, item]) => (
          <button
            key={key}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '1rem',
              gap: '0.5rem',
              background: item.disabled ? '#f3f4f6' : 
                `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
              color: 'white',
              border: 'none',
              borderRadius: '14px',
              cursor: item.disabled ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: item.disabled ? 0.6 : 1,
              boxShadow: item.disabled ? 'none' : `0 4px 12px ${item.color}40`,
              minHeight: '88px'
            }}
            onClick={item.action}
            disabled={item.disabled}
            onMouseEnter={(e) => {
              if (!item.disabled) {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 6px 16px ${item.color}60`;
              }
            }}
            onMouseLeave={(e) => {
              if (!item.disabled) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 12px ${item.color}40`;
              }
            }}
          >
            <span style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{item.icon}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{item.text}</span>
          </button>
        ))}
        
        <button
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '1rem',
            gap: '0.5rem',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
            minHeight: '88px'
          }}
          onClick={exportData}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(99, 102, 241, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.3)';
          }}
        >
          <span style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>📥</span>
          <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Экспорт</span>
        </button>
      </div>

      <Modal
        isOpen={exportModalVisible}
        onClose={() => setExportModalVisible(false)}
      >
        <div style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '1rem',
            color: '#10b981'
          }}>✅</div>
          <h3 style={{ 
            marginTop: 0, 
            color: '#7c3aed',
            fontSize: '1.5rem'
          }}>Экспорт завершен</h3>
          <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>
            Данные успешно экспортированы!
          </p>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
            Файл с данными автоматически скачался.
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <button 
              onClick={() => setExportModalVisible(false)}
              style={{ 
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                padding: '0.75rem 2rem',
                fontSize: '1rem'
              }}
            >
              Закрыть
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default QuickActions;