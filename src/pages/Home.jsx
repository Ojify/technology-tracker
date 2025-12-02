import { useState, useEffect } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import TechnologyCard from '../components/TechnologyCard';
import QuickActions from '../components/QuickActions';
import Statistics from '../components/Statistics';
import ProgressBar from '../shared/ui/ProgressBar';
import Modal from '../shared/ui/Modal';
import useLocalStorage from '../shared/model/useLocalStorage';

const getScreenType = (w) => {
    if (w < 640) return '📱 Мобильный';
    if (w < 1024) return '📱 Планшет';
    return '💻 Десктоп';
};

export default function Home() {
    const [viewport, setViewport] = useState(() => {
        const w = typeof window !== 'undefined' ? window.innerWidth : 0;
        const h = typeof window !== 'undefined' ? window.innerHeight : 0;
        return { w, h, type: getScreenType(w) };
    });

    const initialTechnologies = [
        {
            id: 1,
            title: 'React Components',
            description: 'Изучение базовых компонентов React',
            status: 'not-started',
            category: 'frontend'
        },
        {
            id: 2,
            title: 'Node.js Basics',
            description: 'Основы серверного JavaScript',
            status: 'in-progress',
            category: 'backend'
        },
        {
            id: 3,
            title: 'Database Design',
            description: 'Проектирование баз данных',
            status: 'completed',
            category: 'database'
        },
        {
            id: 4,
            title: 'REST API',
            description: 'Создание RESTful API',
            status: 'not-started',
            category: 'backend'
        }
    ];

    const [technologies, setTechnologies] = useLocalStorage('technologies', initialTechnologies);
    
    const [notesById, setNotesById] = useLocalStorage('tech-notes', {});
    
    const [openedTechId, setOpenedTechId] = useState(null);
    
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleResize = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            setViewport({ w, h, type: getScreenType(w) });
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const cycleStatus = (id) => {
        setTechnologies(prevTechnologies => {
            return prevTechnologies.map(tech => {
                if (tech.id === id) {
                    const statuses = ['not-started', 'in-progress', 'completed'];
                    const currentIndex = statuses.indexOf(tech.status);
                    const nextIndex = (currentIndex + 1) % statuses.length;
                    const newStatus = statuses[nextIndex];
                    
                    return { 
                        ...tech, 
                        status: newStatus 
                    };
                }
                return tech;
            });
        });
    };

    const updateNote = (id, text) => {
        setNotesById(prev => ({ ...prev, [id]: text }));
    };

    const deleteTechnology = (id) => {
        if (window.confirm('Вы уверены, что хотите удалить эту технологию?')) {
            setTechnologies(prev => prev.filter(tech => tech.id !== id));
            setNotesById(prev => {
                const newNotes = { ...prev };
                delete newNotes[id];
                return newNotes;
            });
        }
    };

    const duplicateTechnology = (id) => {
        const techToDuplicate = technologies.find(tech => tech.id === id);
        if (techToDuplicate) {
            const newId = technologies.length > 0 ? Math.max(...technologies.map(t => t.id)) + 1 : 1;
            const duplicatedTech = {
                ...techToDuplicate,
                id: newId,
                title: `${techToDuplicate.title} (копия)`,
                status: 'not-started'
            };
            setTechnologies(prev => [...prev, duplicatedTech]);
        }
    };

    const markAllCompleted = () => {
        setTechnologies(prev => prev.map(tech => ({ ...tech, status: 'completed' })));
    };

    const resetAllStatuses = () => {
        setTechnologies(prev => prev.map(tech => ({ ...tech, status: 'not-started' })));
    };

    const selectRandomTechnology = () => {
        const notStartedTechs = technologies.filter(tech => tech.status === 'not-started');
        if (notStartedTechs.length > 0) {
            const randomTech = notStartedTechs[Math.floor(Math.random() * notStartedTechs.length)];
            setTechnologies(prev => prev.map(tech => 
                tech.id === randomTech.id ? { ...tech, status: 'in-progress' } : tech
            ));
        }
    };

    const shuffleOrder = () => {
        const shuffled = [...technologies].sort(() => Math.random() - 0.5);
        setTechnologies(shuffled);
    };

    const addNewTechnology = () => {
        const newId = technologies.length > 0 ? Math.max(...technologies.map(t => t.id)) + 1 : 1;
        const newTech = {
            id: newId,
            title: `Новая технология ${newId}`,
            description: 'Описание новой технологии',
            status: 'not-started',
            category: 'other'
        };
        setTechnologies(prev => [...prev, newTech]);
    };

    const filteredTechnologies = technologies.filter(tech =>
        tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tech.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const done = technologies.filter(t => t.status === 'completed').length;
    const total = technologies.length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;

    const selectedTech = technologies.find(t => t.id === openedTechId);

    return (
        <div style={{ 
            maxWidth: 1200, 
            margin: "0 auto", 
            padding: "1.5rem 1.5rem 3rem 1.5rem",
            minHeight: '100vh'
        }}>
            {/* Заголовок */}
            <header style={{ 
                marginBottom: '2.5rem',
                textAlign: 'center',
                padding: '2rem 1rem',
                background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(124, 58, 237, 0.3)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 30% 20%, rgba(167, 139, 250, 0.3) 0%, transparent 50%)',
                    zIndex: 1
                }} />
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h1 style={{ 
                        margin: 0, 
                        fontSize: '3rem',
                        fontWeight: '800',
                        marginBottom: '0.5rem',
                        background: 'linear-gradient(135deg, #ffffff, #e0e7ff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        📚 Трекер технологий
                    </h1>
                    <p style={{ 
                        fontSize: '1.2rem', 
                        opacity: 0.9,
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>
                        Отслеживайте свой прогресс в изучении технологий
                    </p>
                </div>
            </header>

            {/* Основной контент в одну колонку */}
            <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Быстрые действия */}
                <QuickActions 
                    onMarkAllCompleted={markAllCompleted}
                    onResetAll={resetAllStatuses}
                    onRandomSelect={selectRandomTechnology}
                    onShuffleOrder={shuffleOrder}
                    onAddTechnology={addNewTechnology}
                    technologies={technologies}
                />
                
                {/* Поиск */}
                <section className="card">
                    <h2 className="section-title">🔍 Поиск технологий</h2>
                    <div style={{ 
                        display: 'flex', 
                        gap: '1rem', 
                        alignItems: 'center',
                        marginTop: '1.25rem'
                    }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <input
                                type="text"
                                placeholder="Поиск по названию или описанию..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ 
                                    padding: '0.875rem 1rem 0.875rem 3rem', 
                                    borderRadius: '12px', 
                                    border: '2px solid #e5e7eb',
                                    fontSize: '1rem',
                                    background: '#faf5ff'
                                }}
                            />
                            <span style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#8b5cf6',
                                fontSize: '1.2rem'
                            }}>🔍</span>
                        </div>
                        <div style={{ 
                            backgroundColor: '#7c3aed', 
                            color: 'white',
                            padding: '0.875rem 1.5rem',
                            borderRadius: '12px',
                            fontWeight: '700',
                            minWidth: '140px',
                            textAlign: 'center',
                            boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)'
                        }}>
                            Найдено: {filteredTechnologies.length}
                        </div>
                    </div>
                </section>
                
                {/* Статистика */}
                <Statistics technologies={technologies} />
            </div>

            {/* Прогресс */}
            <section className="card">
                <h2 className="section-title">📈 Прогресс изучения</h2>
                <ProgressBar 
                    value={percent}
                    label={`${done}/${total} технологий (${percent}%)`}
                />
            </section>

            {/* Отслеживание размера окна */}
            <section className="card">
                <h2 className="section-title">📱 Отслеживание размера окна</h2>
                <p className="muted">Ширина × высота и тип экрана по методичке №21.</p>
                <div style={{ 
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1.25rem',
                    marginTop: '1.5rem'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                        padding: '1.5rem 1rem',
                        borderRadius: '16px',
                        textAlign: 'center',
                        color: 'white',
                        boxShadow: '0 6px 16px rgba(139, 92, 246, 0.3)'
                    }}>
                        <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>Ширина</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800' }}>
                            {viewport.w}px
                        </div>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
                        padding: '1.5rem 1rem',
                        borderRadius: '16px',
                        textAlign: 'center',
                        color: 'white',
                        boxShadow: '0 6px 16px rgba(167, 139, 250, 0.3)'
                    }}>
                        <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>Высота</div>
                        <div style={{ fontSize: '2rem', fontWeight: '800' }}>
                            {viewport.h}px
                        </div>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #c4b5fd, #a78bfa)',
                        padding: '1.5rem 1rem',
                        borderRadius: '16px',
                        textAlign: 'center',
                        color: 'white',
                        boxShadow: '0 6px 16px rgba(196, 181, 253, 0.3)'
                    }}>
                        <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>Тип экрана</div>
                        <div style={{ 
                            fontSize: '1.5rem', 
                            fontWeight: '800',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}>
                            {viewport.type}
                        </div>
                    </div>
                </div>
            </section>

            <RegistrationForm />

            <section className="card">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <h2 className="section-title">🎯 Технологии для изучения</h2>
                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        alignItems: 'center'
                    }}>
                        <div style={{
                            padding: '0.5rem 1rem',
                            background: 'rgba(124, 58, 237, 0.1)',
                            borderRadius: '20px',
                            color: '#7c3aed',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            border: '1px solid rgba(124, 58, 237, 0.2)'
                        }}>
                            Всего: {technologies.length}
                        </div>
                    </div>
                </div>
                
                <div className="technologies-grid">
                    {filteredTechnologies.map(tech => (
                        <TechnologyCard
                            key={tech.id}
                            id={tech.id}
                            name={tech.title}
                            details={tech.description}
                            state={tech.status}
                            type={tech.category}
                            onToggle={() => cycleStatus(tech.id)}
                            note={notesById[tech.id] || ''}
                            onNoteChange={(text) => updateNote(tech.id, text)}
                            onOpen={() => setOpenedTechId(tech.id)}
                            onDelete={deleteTechnology}
                            onDuplicate={duplicateTechnology}
                        />
                    ))}
                </div>
                
                {filteredTechnologies.length === 0 && (
                    <div style={{ 
                        textAlign: 'center', 
                        padding: '3rem 2rem',
                        color: '#6b7280'
                    }}>
                        <div style={{ 
                            fontSize: '4rem', 
                            marginBottom: '1rem',
                            opacity: 0.5
                        }}>🔍</div>
                        <h3 style={{ color: '#4b5563', marginBottom: '0.5rem' }}>
                            Технологии не найдены
                        </h3>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Попробуйте изменить поисковый запрос
                        </p>
                        <button 
                            onClick={addNewTechnology}
                            style={{
                                background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
                                padding: '0.875rem 2rem'
                            }}
                        >
                            ➕ Добавить технологию
                        </button>
                    </div>
                )}
            </section>

            <Modal 
                isOpen={openedTechId !== null} 
                onClose={() => setOpenedTechId(null)}
            >
                {selectedTech && (
                    <section>
                        <h3 style={{ 
                            marginTop: 0, 
                            color: '#7c3aed',
                            fontSize: '1.75rem',
                            paddingBottom: '1rem',
                            borderBottom: '2px solid #f3f4f6'
                        }}>
                            📖 {selectedTech.title}
                        </h3>
                        <p className="muted" style={{ 
                            margin: '1.25rem 0',
                            fontSize: '1.05rem',
                            lineHeight: '1.6'
                        }}>
                            {selectedTech.description}
                        </p>
                        
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1.25rem',
                            margin: '1.5rem 0'
                        }}>
                            <div style={{
                                background: 'rgba(167, 139, 250, 0.1)',
                                padding: '1.25rem',
                                borderRadius: '14px',
                                border: '1px solid rgba(167, 139, 250, 0.2)'
                            }}>
                                <div className="muted" style={{ 
                                    fontSize: '0.85rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    Категория
                                </div>
                                <div style={{ 
                                    fontWeight: '700',
                                    color: '#7c3aed',
                                    fontSize: '1.1rem'
                                }}>
                                    {selectedTech.category}
                                </div>
                            </div>
                            <div style={{
                                background: selectedTech.status === 'completed' ? 'rgba(16, 185, 129, 0.1)' : 
                                           selectedTech.status === 'in-progress' ? 'rgba(245, 158, 11, 0.1)' : 
                                           'rgba(239, 68, 68, 0.1)',
                                padding: '1.25rem',
                                borderRadius: '14px',
                                border: selectedTech.status === 'completed' ? '1px solid rgba(16, 185, 129, 0.2)' : 
                                        selectedTech.status === 'in-progress' ? '1px solid rgba(245, 158, 11, 0.2)' : 
                                        '1px solid rgba(239, 68, 68, 0.2)'
                            }}>
                                <div className="muted" style={{ 
                                    fontSize: '0.85rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    Статус
                                </div>
                                <div style={{ 
                                    fontWeight: '700',
                                    color: selectedTech.status === 'completed' ? '#10b981' : 
                                           selectedTech.status === 'in-progress' ? '#f59e0b' : '#ef4444',
                                    fontSize: '1.1rem'
                                }}>
                                    {selectedTech.status === 'completed' ? '✅ Завершено' : 
                                     selectedTech.status === 'in-progress' ? '🔄 В процессе' : '⭕ Не начато'}
                                </div>
                            </div>
                        </div>
                        
                        <div style={{
                            background: 'rgba(124, 58, 237, 0.05)',
                            padding: '1.25rem',
                            borderRadius: '14px',
                            marginBottom: '1.5rem',
                            border: '1px solid rgba(124, 58, 237, 0.1)'
                        }}>
                            <div className="muted" style={{ 
                                fontSize: '0.85rem',
                                marginBottom: '0.75rem'
                            }}>
                                📝 Заметка
                            </div>
                            <div style={{ 
                                fontWeight: '500',
                                color: '#4b5563',
                                fontSize: '1rem',
                                minHeight: '1.5rem'
                            }}>
                                {notesById[selectedTech.id] || 'Нет заметки'}
                            </div>
                        </div>
                        
                        <div className="btn-row">
                            <button onClick={() => {
                                cycleStatus(selectedTech.id);
                                setOpenedTechId(null);
                            }}>
                                🔄 Сменить статус
                            </button>
                            <button 
                                onClick={() => setOpenedTechId(null)}
                                style={{ 
                                    background: 'linear-gradient(135deg, #6b7280, #4b5563)'
                                }}
                            >
                                Закрыть
                            </button>
                        </div>
                    </section>
                )}
            </Modal>
        </div>
    );
}