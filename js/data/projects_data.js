// Информация о проектах
const projectsData = [
    {
        id: "cyber_risk_forecast",
        name: "AI Insurance Cyber Risk Forecast",
        shortDesc: "Исследовательский ML-проект для прогнозирования " +
            "финансовых потерь от киберинцидентов в страховании. " +
            "Многоголовая нейросеть на PyTorch с общим бэкбоном и " +
            "тремя головами (вероятность инцидента, условный и " +
            "безусловный ущерб) обучается на синтетических данных " +
            "с отраслевыми корреляциями. Реализован полный пайплайн: " +
            "генерация данных, препроцессинг, обучение, инференс, " +
            "визуализация андеррайтинга и консольное приложение с 9 " +
            "командами и тестами.",
        language: "Python",
        category: "ML / AI",
        stack: [
            "PyTorch", "NumPy", "pandas", "SciPy",
            "scikit-learn", "Matplotlib", "Seaborn", "PyYAML",
            "pytest"
        ],
        url: "https://github.com/MordaRedFox/ai-insurance-cyber-risk-forecast"
    },
    {
        id: "sorting_patterns",
        name: "Алгоритмы сортировки и Паттерны проектирования",
        shortDesc: "Учебный проект на C++17/20: коллекция классических " +
            "алгоритмов сортировки (QuickSort, MergeSort, BubbleSort) " +
            "с шаблонными функциями и анализом сложности Big O, " +
            "а также реализации 22 паттернов проектирования GoF, " +
            "каждый в отдельном проекте Visual Studio 2022. " +
            "Отработка SOLID, ООП, умных указателей (unique_ptr, " +
            "shared_ptr), RAII и шаблонного программирования. " +
            "Включает полные описания паттернов со схемами.",
        language: "C++",
        category: "Algorithms",
        stack: ["STL", "Visual Studio 2022", "MSVC", "OOP", "GoF", "SOLID"],
        url: "https://github.com/MordaRedFox/" +
            "sorting-algorithms-and-design-patterns"
    },
    {
        id: "mission_titan",
        name: "Миссия «Титан»",
        shortDesc: "Численная модель гравитационного взаимодействия N тел " +
            "для расчета перелета от Луны к Титану. Учитывает " +
            "возмущения Солнца, планет и спутников по эфемеридам " +
            "NASA SPICE, использует адаптивный метод Рунге-Кутты " +
            "4-го порядка, решает задачу Ламберта, выполняет " +
            "коррекцию методом пристрелки и реализует гравитационный " +
            "маневр у Сатурна со снижением скорости на ~2 км/с. " +
            "Модель рассчитала перелет со стартом 1 августа 2027 г. " +
            "и сближением с Титаном 8 января 2030 г., необходимый " +
            "импульс 18,55 км/с, минимальное расстояние 130 034 км. " +
            "Есть 2D-анимация траектории с реальными орбитами планет.",
        language: "Python",
        category: "Scientific",
        stack: [
            "NumPy", "SciPy", "poliastro", "spiceypy",
            "Matplotlib", "Astropy"
        ],
        url: "https://github.com/MordaRedFox/mission-titan"
    },
    {
        id: "ml",
        name: "Introduction to ML models",
        shortDesc: "Учебный проект по основам машинного обучения с " +
            "реализацией и анализом четырех моделей: линейной и " +
            "логистической регрессии, дерева решений и случайного " +
            "леса. Модели применены к задачам предсказания оценок " +
            "учеников, анализа удовлетворенности авиаперелетами и " +
            "распознавания рукописных цифр MNIST. Для каждой модели " +
            "есть анализ данных, Jupyter-ноутбук, скрипт обучения и " +
            "теоретические материалы. Случайный лес показал точность " +
            "выше 95%.",
        language: "Python",
        category: "ML / AI",
        stack: [
            "scikit-learn", "pandas", "NumPy", "Matplotlib",
            "Seaborn", "Jupyter"
        ],
        url: "https://github.com/MordaRedFox/introduction-to-ml-models"
    },
    {
        id: "homework_tracker",
        name: "HomeworkTracker",
        shortDesc: "Десктопное приложение на .NET 8 / WPF для контроля " +
            "домашних заданий, построенное по паттерну MVVM с " +
            "Entity Framework Core и SQLite. Позволяет вести " +
            "дисциплины, создавать задания с вложениями, сдавать " +
            "решения файлами-ответами, отслеживать прогресс через " +
            "календарь с прогресс-баром, получать уведомления о " +
            "дедлайнах ближайших 3 дней и искать задания с " +
            "подсветкой вхождений. Реализованы валидация данных и " +
            "управление файлами.",
        language: "C#",
        category: "Desktop",
        stack: [".NET 8", "WPF", "EF Core", "SQLite", "MVVM"],
        url: "https://github.com/MordaRedFox/homework-tracker"
    },
    {
        id: "heat_trace_service",
        name: "Сервис моделирования трасс подключения к тепловым сетям",
        shortDesc: "Spring Boot сервис, который автоматически строит " +
            "варианты подключения перспективных ОКС к существующей " +
            "тепловой сети Москвы: выбирает точки врезки, " +
            "трассирует новую сеть в обход препятствий через граф " +
            "видимости и A*, подбирает условные диаметры с " +
            "проверкой углов и предельной длины, считает стоимость " +
            "по нормативам ТП, ранжирует варианты и выгружает " +
            "результат в GeoJSON. Использует PostgreSQL + PostGIS, " +
            "JTS, потоковый парсинг GeoJSON, асинхронную обработку " +
            "и Docker.",
        language: "Java",
        category: "Backend",
        stack: [
            "Spring Boot", "PostgreSQL", "PostGIS", "JTS",
            "Proj4J", "Maven", "Docker", "Testcontainers"
        ],
        url: "https://github.com/MordaRedFox/moscow-heat-trace-service"
    },
    {
        id: "pizzeria",
        name: "Amateur Site Pizzeria",
        shortDesc: "Полнофункциональный сайт пиццерии на Django 5.2 с " +
            "интерактивным меню и категоризацией товаров, " +
            "загружаемым через админ-панель, полноценной системой " +
            "регистрации и профилей пользователей. Реализована " +
            "защита от brute-force через django-axes, CSP-политика " +
            "безопасности, управление медиафайлами через " +
            "django-cleanup, адаптивный дизайн с анимациями, " +
            "пасхалки и секреты на главной странице. Проект " +
            "использует разделение веток main/development со " +
            "сжатием статики.",
        language: "Python",
        category: "Web",
        stack: [
            "Django", "SQLite", "HTML/CSS", "JavaScript",
            "Pillow", "django-axes", "django-cleanup",
            "django-csp", "python-dotenv"
        ],
        url: "https://github.com/MordaRedFox/amateur-site-pizzeria"
    },
    {
        id: "telegram_bot",
        name: "Telegram Feedback Bot",
        shortDesc: "Асинхронный Telegram-бот для сбора обратной связи с " +
            "мультиязычностью (русский и английский). Пользователи " +
            "отправляют администратору сообщения трех типов – " +
            "предложение, жалоба, сообщение – с ограничением " +
            "одного активного обращения до ответа. Админ-панель в " +
            "самом боте позволяет просматривать неотвеченные " +
            "сообщения, отвечать на конкретные обращения и листать " +
            "полную историю переписки с пагинацией. Все данные " +
            "сохраняются в SQLite, ведется логирование.",
        language: "Python",
        category: "Bot",
        stack: ["python-telegram-bot", "asyncio", "SQLite", "Logging"],
        url: "https://github.com/MordaRedFox/telegram-feedback-bot"
    }
];

window.projectsData = projectsData;
