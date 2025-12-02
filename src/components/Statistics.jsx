import './Statistics.css';

const Statistics = ({ technologies }) => {
  const data = {
    totalCount: technologies.length,
    doneCount: technologies.filter(item => item.status === 'completed').length, // Изменено с state на status
    activeCount: technologies.filter(item => item.status === 'in-progress').length, // Изменено с state на status
    pendingCount: technologies.filter(item => item.status === 'not-started').length // Изменено с state на status
  };

  const donePercent = data.totalCount > 0 ? Math.round((data.doneCount / data.totalCount) * 100) : 0;
  const activePercent = data.totalCount > 0 ? Math.round((data.activeCount / data.totalCount) * 100) : 0;

  const getMessage = () => {
    if (data.totalCount === 0) return '🎯 Добавьте технологии для отслеживания прогресса!';
    if (donePercent === 100) return '🎉 Поздравляем! Все технологии изучены! Вы — настоящий эксперт!';
    if (donePercent >= 80) return 'Отличный прогресс! Вы на финишной прямой! 💪';
    if (donePercent >= 60) return 'Отличные результаты! Продолжайте в том же духе! 🔥';
    if (donePercent >= 40) return 'Хороший темп! Вы уже прошли почти половину пути! 🚀';
    if (donePercent >= 20) return 'Прогресс есть! Каждый день приближает к цели! ⭐';
    return 'Начните изучение первой технологии! Маленькие шаги приводят к большим результатам! 🎯';
  };

  const getProgressColor = () => {
    if (donePercent === 100) return '#10b981';
    if (donePercent >= 70) return '#22c55e';
    if (donePercent >= 40) return '#3b82f6';
    if (donePercent >= 20) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="statistics">
      <h2>📊 Статистика прогресса</h2>
      
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon total">📚</div>
          <div className="stat-info">
            <div className="stat-number">{data.totalCount}</div>
            <div className="stat-label">Всего технологий</div>
          </div>
        </div>

        <div className="stat-card completed">
          <div className="stat-icon completed">✅</div>
          <div className="stat-info">
            <div className="stat-number">{data.doneCount}</div>
            <div className="stat-label">Завершено</div>
          </div>
        </div>

        <div className="stat-card in-progress">
          <div className="stat-icon in-progress">🔄</div>
          <div className="stat-info">
            <div className="stat-number">{data.activeCount}</div>
            <div className="stat-label">В процессе</div>
          </div>
        </div>

        <div className="stat-card not-started">
          <div className="stat-icon not-started">⭕</div>
          <div className="stat-info">
            <div className="stat-number">{data.pendingCount}</div>
            <div className="stat-label">Не начато</div>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <h3 style={{ color: getProgressColor() }}>
            Общий прогресс: {donePercent}%
          </h3>
          <div className="progress-subtitle">{getMessage()}</div>
        </div>
        
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill completed-fill"
              style={{ width: `${donePercent}%` }}
            ></div>
            <div 
              className="progress-fill in-progress-fill"
              style={{ width: `${activePercent}%` }}
            ></div>
          </div>
          <div className="progress-labels">
            <span className="progress-label-left">
              Завершено: {donePercent}%
            </span>
            <span className="progress-label-right">
              В процессе: {activePercent}%
            </span>
          </div>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(124, 58, 237, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(124, 58, 237, 0.1)'
        }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ 
              fontSize: '0.9rem', 
              color: '#6b7280',
              marginBottom: '0.25rem'
            }}>
              Эффективность
            </div>
            <div style={{ 
              fontSize: '1.5rem', 
              fontWeight: '800',
              color: '#7c3aed'
            }}>
              {data.totalCount > 0 ? Math.round((data.doneCount / data.totalCount) * 100) : 0}%
            </div>
          </div>
          
          <div style={{ 
            width: '1px', 
            background: 'rgba(124, 58, 237, 0.2)',
            margin: '0 1rem'
          }}></div>
          
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ 
              fontSize: '0.9rem', 
              color: '#6b7280',
              marginBottom: '0.25rem'
            }}>
              Активность
            </div>
            <div style={{ 
              fontSize: '1.5rem', 
              fontWeight: '800',
              color: '#f59e0b'
            }}>
              {data.activeCount}/{data.totalCount}
            </div>
          </div>
          
          <div style={{ 
            width: '1px', 
            background: 'rgba(124, 58, 237, 0.2)',
            margin: '0 1rem'
          }}></div>
          
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ 
              fontSize: '0.9rem', 
              color: '#6b7280',
              marginBottom: '0.25rem'
            }}>
              Осталось
            </div>
            <div style={{ 
              fontSize: '1.5rem', 
              fontWeight: '800',
              color: '#ef4444'
            }}>
              {data.pendingCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;