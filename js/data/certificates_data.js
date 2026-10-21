// Данные сертификатов с группировкой по категориям
const certificatesData = {
    "Наука и хакатоны": [
        {
            file: "media/certificates/science_and_hackathons/marathon_1c_2025.pdf",
            title: "Всероссийский IT-марафон «Цифровые инструменты для бизнеса», 2025",
            description: "Победитель (II степени) во всероссийском марафоне по 1С. С командой разработали прикладное решение в кейсе «Интеллектуальный помощник менеджера по продажам»."
        },
        {
            file: "media/certificates/science_and_hackathons/security_digital_universe_2026.pdf",
            title: "Диплом I степени по научной конференции, 2026",
            description: "Победитель III Ежегодного международного форума студентов и молодых ученых «Безопасность в цифровой вселенной»."
        },
        {
            file: "media/certificates/science_and_hackathons/modern_trends_tech_dev_2026.pdf",
            title: "Диплом II степени по научной конференции, 2026",
            description: "Победитель XI Научно-технической конференции студентов и аспирантов РТУ МИРЭА «Современные тренды технологического развития»."
        },
        {
            file: "media/certificates/science_and_hackathons/personnel_for_space_2_2026.pdf",
            title: "Участник II диктанта «Кадры для космоса», 2026",
            description: "Принимал участие во II Всероссийском диктанте «Кадры для космоса»"
        },
        {
            file: "media/certificates/science_and_hackathons/personnel_for_space_3_2026.pdf",
            title: "Участник III диктанта «Кадры для космоса», 2026",
            description: "Принимал участие во III Всероссийском диктанте «Кадры для космоса»"
        },
        {
            file: "media/certificates/science_and_hackathons/sberbank_digital_marathon_2026.pdf",
            title: "Участник «Цифрового марафона 2026»",
            description: "Принимал участие в «Цифровом марафоне 2026» от Сбербанка."
        },
        {
            file: "media/certificates/science_and_hackathons/ru_code_2025.pdf",
            title: "Финал «РуКод 2025»",
            description: "Принимал участие в финале РуКода в 2025 году в дивизионе E-F."
        },
        {
            file: "media/certificates/science_and_hackathons/mtc_true_tech_champ_2025.pdf",
            title: "Полуфинал «MTC True Tech Champ 2025»",
            description: "Принимал участие в полуфинале MTC True Tech Champ 2025 в алгоритмическом треке."
        },
        {
            file: "media/certificates/science_and_hackathons/digitalization_of_justice_2025.pdf",
            title: "Участник научной конференции, 2025",
            description: "Участник IV Ежегодной национальной научно-практической конференции «Цифровизация правосудия проблемы и перспективы»."
        },
        {
            file: "media/certificates/science_and_hackathons/mathematical_battle_2025.pdf",
            title: "Участник «Математического боя», 2025",
            description: "Принимал участие в командном соревновании по решению нестандартных математических задач с защитой решений."
        }
    ],
    "Яндекс": [
        {
            file: "media/certificates/yandex/algorithm_training_8.pdf",
            title: "Тренировки. Забег по алгоритмам",
            description: "Тренировки от Яндекса. Решение олимпиадных алгоритмических задач с обучением."
        },
        {
            file: "media/certificates/yandex/ml_training_4.pdf",
            title: "Тренировки. ML-забег",
            description: "Тренировки от Яндекса. Изучение машинного обучения с решением практических кейсов."
        },
        {
            file: "media/certificates/yandex/conference_YaCe_2026.pdf",
            title: "Участник конференции YaCe 2026",
            description: "Конференция Яндекса: роль ИИ в обучении, навыки будущего и учеба в быстро меняющихся технологиях."
        }
    ],
    "Сириус": [
        {
            file: "media/certificates/sirius/introduction_to_machine_learning.pdf",
            title: "Введение в машинное обучение",
            description: "Курс от «Сириус». Изучение основ машинного обучения."
        },
        {
            file: "media/certificates/sirius/deep_learning.pdf",
            title: "Глубокое обучение",
            description: "Курс от «Сириус». Изучение основ глубокого обучения нейросетей."
        },
        {
            file: "media/certificates/sirius/natural_language_processing.pdf",
            title: "Обработка естественного языка",
            description: "Курс от «Сириус». Изучение основ обработки естественного языка с помощью нейросетей."
        },
        {
            file: "media/certificates/sirius/python_data_analysis.pdf",
            title: "Анализ данных на Python",
            description: "Курс от «Сириус». Изучение аналитики данных с помощью скриптов на Python."
        },
        {
            file: "media/certificates/sirius/introduction_to_algorithms_cpp.pdf",
            title: "Введение в алгоритмы: реализация на языке C++",
            description: "Курс от «Сириус». Изучение основ алгоритмики с реализацией на C++."
        },
        {
            file: "media/certificates/sirius/introduction_to_algorithms_python.pdf",
            title: "Введение в алгоритмы: реализация на языке Python",
            description: "Курс от «Сириус». Изучение основ алгоритмики с реализацией на Python."
        },
        {
            file: "media/certificates/sirius/introduction_to_programming_cpp.pdf",
            title: "Введение в программирование на языке С++",
            description: "Курс от «Сириус». Изучение основ и синтаксиса C++."
        },
        {
            file: "media/certificates/sirius/introduction_to_programming_python.pdf",
            title: "Введение в программирование на языке Python",
            description: "Курс от «Сириус». Изучение основ и синтаксиса Python."
        },
        {
            file: "media/certificates/sirius/linear_algebra.pdf",
            title: "Линейная алгебра",
            description: "Курс от «Сириус». Изучение основ линейной алгебры."
        },
        {
            file: "media/certificates/sirius/mathematical_analysis.pdf",
            title: "Математический анализ",
            description: "Курс от «Сириус». Изучение основ математического анализа."
        }
    ]
};

window.certificatesData = certificatesData;
