// Ожидаем полной загрузки DOM перед выполнением скрипта
document.addEventListener('DOMContentLoaded', function() {
    // Получаем ссылки на основные элементы формы
    const form = document.getElementById('validationForm');
    const validateHtml5Btn = document.getElementById('validateHtml5Btn');
    const validateJsBtn = document.getElementById('validateJsBtn');
    const submitBtn = document.getElementById('submitBtn');

    // 1. ВАЛИДАЦИЯ ЧЕРЕЗ HTML5 АТРИБУТЫ
    // Использует встроенные возможности браузера для валидации
    validateHtml5Btn.addEventListener('click', function() {
        clearErrors(); // Очищаем предыдущие сообщения об ошибках
        
        const username = document.getElementById('username');
        const email = document.getElementById('email');
        
        // Проверка валидности через HTML5 Constraint Validation API
        // checkValidity() - встроенный метод, проверяющий соответствие атрибутам валидации
        if (!username.checkValidity()) {
            // Если поле невалидно, показываем сообщение об ошибке
            showError('usernameError', getHtml5ValidationMessage(username));
        }
        
        if (!email.checkValidity()) {
            showError('emailError', getHtml5ValidationMessage(email));
        }
        
        // Проверяем валидность всей формы
        if (form.checkValidity()) {
            showResult('HTML5 валидация: Все поля корректны!', 'success');
        }
    });

    // 2. ВАЛИДАЦИЯ ЧЕРЕЗ JAVASCRIPT
    // Более гибкий подход с использованием регулярных выражений и кастомной логики
    validateJsBtn.addEventListener('click', function() {
        clearErrors(); // Очищаем предыдущие ошибки
        
        const errors = []; // Массив для сбора всех ошибок
        
        // ПРОВЕРКА ИМЕНИ ПОЛЬЗОВАТЕЛЯ
        const username = document.getElementById('username').value;
        if (!validateUsername(username)) {
            showError('usernameError', 'Имя должно содержать только буквы и цифры (3-20 символов)');
            errors.push('Ошибка в имени пользователя');
        }
        
        // ПРОВЕРКА EMAIL С РЕГУЛЯРНЫМ ВЫРАЖЕНИЕМ
        const email = document.getElementById('email').value;
        if (!validateEmail(email)) {
            showError('emailError', 'Введите корректный email адрес');
            errors.push('Ошибка в email');
        }
        
        // ПРОВЕРКА ТЕЛЕФОНА (НЕОБЯЗАТЕЛЬНОЕ ПОЛЕ)
        const phone = document.getElementById('phone').value;
        // Проверяем только если поле не пустое
        if (phone && !validatePhone(phone)) {
            showError('phoneError', 'Формат телефона: +7-XXX-XXX-XX-XX');
            errors.push('Ошибка в телефоне');
        }
        
        // ПРОВЕРКА ПАРОЛЯ (СЛОЖНАЯ ВАЛИДАЦИЯ)
        const password = document.getElementById('password').value;
        const passwordError = validatePassword(password);
        if (passwordError) {
            showError('passwordError', passwordError);
            errors.push('Ошибка в пароле');
        }
        
        // ПРОВЕРКА ПОДТВЕРЖДЕНИЯ ПАРОЛЯ
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Пароли не совпадают');
            errors.push('Пароли не совпадают');
        }
        
        // ПРОВЕРКА ВОЗРАСТА (НЕОБЯЗАТЕЛЬНОЕ ПОЛЕ)
        const age = document.getElementById('age').value;
        // Проверяем только если поле не пустое
        if (age && !validateAge(age)) {
            showError('ageError', 'Возраст должен быть от 18 до 100 лет');
            errors.push('Ошибка в возрасте');
        }
        
        // ВЫВОД РЕЗУЛЬТАТОВ ВАЛИДАЦИИ
        if (errors.length === 0) {
            showResult('JS валидация: Все поля корректны!', 'success');
        } else {
            showResult('Обнаружены ошибки: ' + errors.join(', '), 'error');
        }
    });

    // 3. ОБРАБОТКА ОТПРАВКИ ФОРМЫ
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Предотвращаем стандартную отправку формы
        
        validateJsBtn.click(); // Выполняем JS валидацию при отправке
        
        // Если форма валидна, обрабатываем отправку
        if (form.checkValidity()) {
            alert('Форма успешно отправлена!');
            form.reset(); // Сбрасываем форму
            clearErrors(); // Очищаем ошибки
            showResult('', 'success'); // Очищаем результат
        }
    });

    // ФУНКЦИИ ВАЛИДАЦИИ С РЕГУЛЯРНЫМИ ВЫРАЖЕНИЯМИ

    /**
     * Валидация имени пользователя
     * @param {string} username - Имя пользователя для проверки
     * @returns {boolean} - true если валидно, false если нет
     * Регулярное выражение: /^[A-Za-zА-Яа-яЁё0-9]{3,20}$/
     * - ^ - начало строки
     * - [A-Za-zА-Яа-яЁё0-9] - латинские/кириллические буквы и цифры
     * - {3,20} - длина от 3 до 20 символов
     * - $ - конец строки
     */
    function validateUsername(username) {
        const regex = /^[A-Za-zА-Яа-яЁё0-9]{3,20}$/;
        return regex.test(username);
    }

    /**
     * Валидация email адреса
     * @param {string} email - Email для проверки
     * @returns {boolean} - true если валидно, false если нет
     * Регулярное выражение: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
     * - ^[^\s@]+ - начало строки, любые символы кроме пробела и @ (1 или более)
     * - @ - символ @
     * - [^\s@]+ - домен, любые символы кроме пробела и @ (1 или более)
     * - \. - точка
     * - [^\s@]+$ - доменная зона, любые символы кроме пробела и @ до конца строки
     */
    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    /**
     * Валидация номера телефона в формате России
     * @param {string} phone - Телефон для проверки
     * @returns {boolean} - true если валидно, false если нет
     * Регулярное выражение: /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/
     * - ^\+7- - начало с +7-
     * - \d{3} - 3 цифры (код оператора)
     * - \d{3} - 3 цифры
     * - \d{2} - 2 цифры
     * - \d{2}$ - 2 цифры в конце
     */
    function validatePhone(phone) {
        const regex = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/;
        return regex.test(phone);
    }

    /**
     * Комплексная валидация пароля
     * @param {string} password - Пароль для проверки
     * @returns {string|null} - Сообщение об ошибке или null если пароль валиден
     * Проверяет:
     * - Длину (минимум 8 символов)
     * - Наличие строчных букв
     * - Наличие заглавных букв
     * - Наличие цифр
     * - Наличие специальных символов
     */
    function validatePassword(password) {
        // Проверка минимальной длины
        if (password.length < 8) {
            return 'Пароль должен содержать минимум 8 символов';
        }
        // Проверка строчных букв (positive lookahead)
        if (!/(?=.*[a-z])/.test(password)) {
            return 'Пароль должен содержать строчные буквы';
        }
        // Проверка заглавных букв
        if (!/(?=.*[A-Z])/.test(password)) {
            return 'Пароль должен содержать заглавные буквы';
        }
        // Проверка цифр
        if (!/(?=.*\d)/.test(password)) {
            return 'Пароль должен содержать цифры';
        }
        // Проверка специальных символов
        if (!/(?=.*[!@#$%^&*])/.test(password)) {
            return 'Пароль должен содержать специальные символы';
        }
        return null; // Пароль прошел все проверки
    }

    /**
     * Валидация возраста
     * @param {string|number} age - Возраст для проверки
     * @returns {boolean} - true если возраст от 18 до 100 лет
     */
    function validateAge(age) {
        // Преобразуем в число и проверяем диапазон
        return age >= 18 && age <= 100;
    }

    // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ

    /**
     * Показывает сообщение об ошибке для конкретного поля
     * @param {string} elementId - ID элемента для отображения ошибки
     * @param {string} message - Текст сообщения об ошибке
     */
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.className = 'error'; // Устанавливаем класс для стилизации
    }

    /**
     * Показывает общий результат валидации
     * @param {string} message - Текст сообщения
     * @param {string} type - Тип сообщения ('success' или 'error')
     */
    function showResult(message, type) {
        const resultElement = document.getElementById('validationResult');
        resultElement.textContent = message;
        resultElement.className = type === 'success' ? 'success' : 'error';
    }

    /**
     * Очищает все сообщения об ошибках
     */
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error');
        errorElements.forEach(element => {
            element.textContent = ''; // Очищаем текст
        });
        // Очищаем общий результат
        document.getElementById('validationResult').textContent = '';
    }

    /**
     * Получает понятное сообщение об ошибке из HTML5 валидации
     * @param {HTMLInputElement} input - Элемент input
     * @returns {string} - Текст сообщения об ошибке
     * Использует validityState объекта для определения типа ошибки
     */
    function getHtml5ValidationMessage(input) {
        // valueMissing - поле обязательно, но пустое
        if (input.validity.valueMissing) {
            return 'Это поле обязательно для заполнения';
        }
        // tooShort - значение короче minlength
        if (input.validity.tooShort) {
            return `Минимальная длина: ${input.minLength} символов`;
        }
        // tooLong - значение длиннее maxlength
        if (input.validity.tooLong) {
            return `Максимальная длина: ${input.maxLength} символов`;
        }
        // typeMismatch - несоответствие типу (email, url и т.д.)
        if (input.validity.typeMismatch) {
            return 'Неверный формат данных';
        }
        // patternMismatch - несоответствие шаблону pattern
        if (input.validity.patternMismatch) {
            return input.title || 'Неверный формат'; // Используем title как подсказку
        }
        return 'Неверное значение'; // Общее сообщение для других ошибок
    }

    // РЕАЛЬНАЯ ВАЛИДАЦИЯ ПРИ ВВОДЕ (LIVE VALIDATION)
    // Обработчик для поля телефона - автоматически форматирует ввод
    document.getElementById('phone').addEventListener('input', function(e) {
        // Удаляем все символы, кроме цифр и знаков +, -
        this.value = this.value.replace(/[^\d+-]/g, '');
    });
});