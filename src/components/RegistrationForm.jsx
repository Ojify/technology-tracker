import { useState } from 'react';

export default function RegistrationForm() {
    // Состояние формы
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    // Состояние ошибок
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        message: ''
    });

    // Валидация поля
    const validateField = (name, value) => {
        switch (name) {
            case "name": 
                return value.trim().length >= 2 ? "" : "Имя не короче 2 символов";
            case "email": 
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Некорректный email";
            case "message": 
                return value.trim().length >= 10 ? "" : "Сообщение не короче 10 символов";
            default: 
                return "";
        }
    };

    // Обработчик изменения поля
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    };

    // Обработчик потери фокуса
    const handleBlur = (e) => {
        const { name, value } = e.target;
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    };

    // Проверка наличия ошибок
    const hasErrors = 
        Object.values(errors).some(Boolean) ||
        !formData.name ||
        !formData.email ||
        !formData.message;

    // Обработчик отправки формы
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!hasErrors) {
            console.log('Форма отправлена:', formData);
            alert('Форма успешно отправлена!');
            // Сброс формы
            setFormData({ name: '', email: '', message: '' });
            setErrors({ name: '', email: '', message: '' });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form card">
            <h2 className="section-title">Регистрация</h2>
            
            {/* Поле имени */}
            <div className="form-group">
                <label htmlFor="name">Имя *</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Введите ваше имя"
                />
                {errors.name && <span role="alert" className="error">{errors.name}</span>}
            </div>

            {/* Поле email */}
            <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="example@mail.com"
                />
                {errors.email && <span role="alert" className="error">{errors.email}</span>}
            </div>

            {/* Поле сообщения */}
            <div className="form-group">
                <label htmlFor="message">Сообщение *</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    rows={3}
                    placeholder="Введите ваше сообщение..."
                />
                {errors.message && <span role="alert" className="error">{errors.message}</span>}
            </div>

            {/* Кнопка отправки */}
            <button 
                type="submit" 
                disabled={hasErrors}
                className={hasErrors ? 'disabled' : ''}
            >
                Зарегистрироваться
            </button>
        </form>
    );
}