// Демонстрация работы с регулярными выражениями

document.addEventListener('DOMContentLoaded', function() {
    const demoArea = document.getElementById('demoArea');
    
    // 1. Различные типы регулярных выражений и флаги
    demonstrateRegexBasics();
    
    // 2. Методы RegExp: test(), exec()
    demonstrateRegExpMethods();
    
    // 3. Методы String: split(), match(), search(), replace()
    demonstrateStringMethods();
});

function demonstrateRegexBasics() {
    console.log('=== РАЗЛИЧНЫЕ ТИПЫ РЕГУЛЯРНЫХ ВЫРАЖЕНИЙ И ФЛАГИ ===');
    
    // Литеральная нотация
    const regex1 = /abc/;
    
    // Конструктор RegExp
    const regex2 = new RegExp('abc');
    
    // Флаги:
    // i - игнорирование регистра
    const caseInsensitive = /hello/i;
    console.log('Флаг i:', caseInsensitive.test('HELLO')); // true
    
    // g - глобальный поиск
    const globalRegex = /a/g;
    const testString = 'abc abc abc';
    console.log('Флаг g:', testString.match(globalRegex)); // ['a', 'a', 'a']
    
    // m - многострочный режим
    const multiLine = /^abc/m;
    const multiLineString = 'def\nabc';
    console.log('Флаг m:', multiLine.test(multiLineString)); // true
    
    // Примеры сложных регулярных выражений
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/;
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    
    console.log('Email validation:', emailRegex.test('test@example.com')); // true
    console.log('Phone validation:', phoneRegex.test('+7-123-456-78-90')); // true
}

function demonstrateRegExpMethods() {
    console.log('\n=== МЕТОДЫ RegExp: test() и exec() ===');
    
    const text = 'JavaScript is awesome! JavaScript is powerful!';
    const regex = /JavaScript/g;
    
    // Метод test() - проверка наличия совпадения
    console.log('test() результат:', regex.test(text)); // true
    
    // Метод exec() - поиск совпадения с информацией
    regex.lastIndex = 0; // Сброс позиции поиска
    let result;
    while ((result = regex.exec(text)) !== null) {
        console.log('exec() найден:', result[0], 'на позиции:', result.index);
    }
    
    // Пример с группами захвата
    const dateRegex = /(\d{2})\.(\d{2})\.(\d{4})/;
    const dateText = 'Сегодня 25.12.2023 года';
    const dateResult = dateRegex.exec(dateText);
    
    if (dateResult) {
        console.log('Полная дата:', dateResult[0]);
        console.log('День:', dateResult[1]);
        console.log('Месяц:', dateResult[2]);
        console.log('Год:', dateResult[3]);
    }
}

function demonstrateStringMethods() {
    console.log('\n=== МЕТОДЫ String: split(), match(), search(), replace() ===');
    
    const sampleText = 'JavaScript, Python, Java, C++, Ruby';
    
    // 1. split() - разделение строки по регулярному выражению
    const languages = sampleText.split(/,\s*/);
    console.log('split() результат:', languages);
    
    // 2. match() - поиск всех совпадений
    const wordRegex = /\b[A-Z][a-z]+\b/g;
    const words = sampleText.match(wordRegex);
    console.log('match() результат:', words);
    
    // 3. search() - поиск позиции первого совпадения
    const position = sampleText.search(/Python/);
    console.log('search() позиция Python:', position);
    
    // 4. replace() - замена по регулярному выражению
    const replaced = sampleText.replace(/Java/g, 'ECMA');
    console.log('replace() результат:', replaced);
    
    // Практические примеры
    demonstratePracticalExamples();
}

function demonstratePracticalExamples() {
    console.log('\n=== ПРАКТИЧЕСКИЕ ПРИМЕРЫ ===');
    
    // Пример 1: Валидация и форматирование телефона
    function formatPhone(phone) {
        const phoneRegex = /^(\d{1,3})?[\s\-]?\(?(\d{3})\)?[\s\-]?(\d{3})[\s\-]?(\d{2})[\s\-]?(\d{2})$/;
        const match = phoneRegex.exec(phone.replace(/[^\d]/g, ''));
        
        if (match) {
            return `+7-${match[2]}-${match[3]}-${match[4]}-${match[5]}`;
        }
        return null;
    }
    
    console.log('Форматирование телефона:', formatPhone('9123456789'));
    
    // Пример 2: Поиск всех email в тексте
    const textWithEmails = 'Contact us at info@example.com or support@test.org for help.';
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = textWithEmails.match(emailRegex);
    console.log('Найденные email:', emails);
    
    // Пример 3: Замена дат в формате DD/MM/YYYY на MM-DD-YYYY
    const textWithDates = 'Meeting on 25/12/2023 and 01/01/2024';
    const dateReplaced = textWithDates.replace(/(\d{2})\/(\d{2})\/(\d{4})/g, '$2-$1-$3');
    console.log('Замена дат:', dateReplaced);
    
    // Пример 4: Извлечение хештегов
    const socialText = 'Learning #JavaScript and #WebDevelopment is fun! #coding';
    const hashtagRegex = /#\w+/g;
    const hashtags = socialText.match(hashtagRegex);
    console.log('Хештеги:', hashtags);
}

// Дополнительные примеры с различными флагами и модификаторами
function demonstrateAdvancedRegex() {
    console.log('\n=== ПРОДВИНУТЫЕ ВОЗМОЖНОСТИ REGEX ===');
    
    // Жадный vs ленивый квантификатор
    const greedyRegex = /<.*>/;
    const lazyRegex = /<.*?>/;
    const htmlString = '<div>Hello</div><p>World</p>';
    
    console.log('Жадный поиск:', htmlString.match(greedyRegex)[0]);
    console.log('Ленивый поиск:', htmlString.match(lazyRegex)[0]);
    
    // Позиционные assertions
    const positiveLookahead = /\d+(?= dollars)/;
    const negativeLookahead = /\d+(?! dollars)/;
    
    console.log('Positive lookahead:', '100 dollars'.match(positiveLookahead));
    console.log('Negative lookahead:', '100 euros'.match(negativeLookahead));
}

// Запуск демонстрации
demonstrateAdvancedRegex();