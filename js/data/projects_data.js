// Информация о проектах
const projectsData = [
    {
        id: "cyber_risk_forecast",
        name: "AI Insurance Cyber Risk Forecast",
        shortDesc: "Исследовательский ML-проект для прогнозирования финансовых потерь от киберинцидентов в страховании. Многоголовая нейросеть на PyTorch с общим бэкбоном оценивает вероятность инцидента, условный и ожидаемый ущерб, плюс полный пайплайн от генерации синтетических данных до визуализации андеррайтинга и консольное приложение с тестами.",
        language: "Python",
        url: "https://github.com/MordaRedFox/ai-insurance-cyber-risk-forecast"
    },
    {
        id: "sorting_patterns",
        name: "Алгоритмы сортировки и Паттерны проектирования",
        shortDesc: "Учебный проект на C++17/20: коллекция классических алгоритмов сортировки (QuickSort, MergeSort, BubbleSort) с шаблонными функциями и анализом сложности, а также реализации 22 паттернов проектирования GoF, каждый в отдельном проекте Visual Studio. Отработка SOLID, ООП, умных указателей и RAII.",
        language: "C++",
        url: "https://github.com/MordaRedFox/sorting-algorithms-and-design-patterns"
    },
    {
        id: "mission_titan",
        name: "Миссия «Титан»",
        shortDesc: "Численная модель гравитационного взаимодействия N тел для расчета перелета от Луны к Титану. Учитывает возмущения Солнца, планет и спутников по эфемеридам NASA SPICE, использует адаптивный метод Рунге-Кутты 4-го порядка, решает задачу Ламберта, выполняет коррекцию методом пристрелки и реализует гравитационный маневр у Сатурна со снижением скорости на ~2 км/с. Есть 2D-анимация траектории с реальными орбитами планет.",
        language: "Python",
        url: "https://github.com/MordaRedFox/mission-titan"
    },
    {
        id: "ml",
        name: "Introduction to ML models",
        shortDesc: "Реализация и анализ четырех моделей ML: линейная и логистическая регрессия, дерево решений, случайный лес. Модели выполнены для задач предсказания оценок, анализа удовлетворенности, распознавания цифр.",
        language: "Python",
        url: "https://github.com/MordaRedFox/introduction-to-ml-models"
    },
    {
        id: "homework_tracker",
        name: "HomeworkTracker",
        shortDesc: "Десктопное приложение для контроля домашних заданий на .NET 8 / WPF с Entity Framework Core и SQLite. Позволяет вести дисциплины, создавать задания с вложениями, сдавать решения, отслеживать прогресс через календарь, получать уведомления о дедлайнах и искать задания с подсветкой вхождений.",
        language: "C#",
        url: "https://github.com/MordaRedFox/homework-tracker"
    },
    {
        id: "heat_trace_service",
        name: "Сервис моделирования трасс подключения к тепловым сетям",
        shortDesc: "Spring Boot сервис, который автоматически строит варианты подключения перспективных ОКС к существующей тепловой сети Москвы: выбирает точки врезки, трассирует новую сеть в обход препятствий через граф видимости и A*, подбирает условные диаметры, считает стоимость и выгружает результат в GeoJSON. Использует PostgreSQL + PostGIS, JTS, потоковый парсинг GeoJSON и асинхронную обработку.",
        language: "Java",
        url: "https://github.com/MordaRedFox/moscow-heat-trace-service"
    },
    {
        id: "pizzeria",
        name: "Amateur Site Pizzeria",
        shortDesc: "Полноценный сайт пиццерии на Django с системой аутентификации и защитой от веб-угроз. Есть хорошая админ панель для управления пользователями и меню сайта. Сайт является интерактивным и содержит секреты.",
        language: "Python",
        url: "https://github.com/MordaRedFox/amateur-site-pizzeria"
    },
    {
        id: "telegram_bot",
        name: "Telegram Feedback Bot",
        shortDesc: "Асинхронный Telegram-бот для сбора обратной связи с мультиязычностью, очередью сообщений и админ-панелью в самом боте. Пользователи пишут боту запрос, который он перенаправляет админимтратору.",
        language: "Python",
        url: "https://github.com/MordaRedFox/telegram-feedback-bot"
    }
];

window.projectsData = projectsData;
