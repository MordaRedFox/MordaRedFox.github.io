// Данные навыков с иконками/логотипами для каждого навыка
const skillIcons = {
    code: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<polyline points="16 18 22 12 16 6"/>' +
        '<polyline points="8 6 2 12 8 18"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 ' +
        '1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-' +
        '7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-' +
        '6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<line x1="18" y1="20" x2="18" y2="10"/>' +
        '<line x1="12" y1="20" x2="12" y2="4"/>' +
        '<line x1="6" y1="20" x2="6" y2="14"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>' +
        '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' +
        '</svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<circle cx="12" cy="12" r="10"/>' +
        '<line x1="2" y1="12" x2="22" y2="12"/>' +
        '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 ' +
        '0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 ' +
        '0 0 1 4-10z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<polygon points="12 2 2 7 12 12 22 7 12 2"/>' +
        '<polyline points="2 17 12 22 22 17"/>' +
        '<polyline points="2 12 12 17 22 12"/></svg>'
};

const techLogos = {
    // Языки
    cpp: "media/icons/tech/cpp.svg",
    python: "media/icons/tech/python.svg",
    csharp: "media/icons/tech/csharp.svg",
    go: "media/icons/tech/go.svg",
    mysql: "media/icons/tech/mysql.svg",
    javascript: "media/icons/tech/javascript.svg",
    html5: "media/icons/tech/html5.svg",
    css3: "media/icons/tech/css3.svg",
    // Инструменты
    git: "media/icons/tech/git.svg",
    linux: "media/icons/tech/linux.svg",
    docker: "media/icons/tech/docker.svg",
    postgresql: "media/icons/tech/postgresql.svg",
    kubernetes: "media/icons/tech/kubernetes.svg",
    cmake: "media/icons/tech/cmake.svg",
    visualstudio: "media/icons/tech/visualstudio.svg",
    vscode: "media/icons/tech/vscode.svg",
    githubactions: "media/icons/tech/githubactions.svg",
    // DS / ML
    pytorch: "media/icons/tech/pytorch.svg",
    scikitlearn: "media/icons/tech/scikitlearn.svg",
    pandas: "media/icons/tech/pandas.svg",
    numpy: "media/icons/tech/numpy.svg",
    scipy: "media/icons/tech/scipy.svg",
    matplotlib: "media/icons/tech/matplotlib.svg",
    seaborn: "media/icons/tech/seaborn.svg",
    jupyter: "media/icons/tech/jupyter.svg",
    pytest: "media/icons/tech/pytest.svg",
    yaml: "media/icons/tech/yaml.svg",
    // Планы
    rust: "media/icons/tech/rust.svg",
    flutter: "media/icons/tech/flutter.svg",
    tensorflow: "media/icons/tech/tensorflow.svg",
    vulkan: "media/icons/tech/vulkan.svg",
    gitlab: "media/icons/tech/gitlab.svg",
    jenkins: "media/icons/tech/jenkins.svg"
};

const skillCategories = [
    {
        title: "Языки программирования",
        icon: "code",
        groups: [
            {
                name: "Основные",
                skills: [
                    { name: "C++17/20", icon: "cpp" },
                    { name: "Python", icon: "python" },
                    { name: "C#", icon: "csharp" }
                ]
            },
            {
                name: "Второстепенные",
                skills: [
                    { name: "Go", icon: "go" },
                    { name: "SQL", icon: "mysql" },
                    { name: "JavaScript", icon: "javascript" }
                ]
            },
            {
                name: "Верстка",
                skills: [
                    { name: "HTML5", icon: "html5" },
                    { name: "CSS3", icon: "css3" }
                ]
            }
        ]
    },
    {
        title: "Инструменты и технологии",
        icon: "tool",
        groups: [
            {
                name: "C++ и память",
                skills: [
                    { name: "STL", icon: "cpp" },
                    { name: "RAII", icon: "cpp" },
                    { name: "Smart Pointers", icon: "cpp" },
                    { name: "Move Semantics", icon: "cpp" }
                ]
            },
            {
                name: "Архитектура и практики",
                skills: [
                    { name: "Design Patterns (GoF)", svg: "layers" },
                    { name: "OOP", svg: "layers" },
                    { name: "SOLID", svg: "layers" },
                    { name: "DRY", svg: "layers" }
                ]
            },
            {
                name: "Инфраструктура",
                skills: [
                    { name: "CMake", icon: "cmake" },
                    { name: "Git", icon: "git" },
                    { name: "Linux", icon: "linux" },
                    { name: "Docker", icon: "docker" },
                    { name: "CI/CD", icon: "githubactions" },
                    { name: "Kubernetes", icon: "kubernetes" }
                ]
            },
            {
                name: "Сети и протоколы",
                skills: [
                    { name: "REST", svg: "globe" },
                    { name: "gRPC", svg: "globe" },
                    { name: "TCP/IP", svg: "globe" },
                    { name: "DNS/SSH", svg: "globe" },
                    { name: "HTTP/HTTPS", svg: "globe" },
                    { name: "SSL/TLS", svg: "globe" }
                ]
            },
            {
                name: "Базы данных и IDE",
                skills: [
                    { name: "PostgreSQL", icon: "postgresql" },
                    { name: "Visual Studio", icon: "visualstudio" },
                    { name: "VS Code", icon: "vscode" }
                ]
            }
        ]
    },
    {
        title: "Data Science / ML",
        icon: "chart",
        groups: [
            {
                name: "ML / DL",
                skills: [
                    { name: "PyTorch", icon: "pytorch" },
                    { name: "scikit-learn", icon: "scikitlearn" }
                ]
            },
            {
                name: "Данные",
                skills: [
                    { name: "pandas", icon: "pandas" },
                    { name: "NumPy", icon: "numpy" },
                    { name: "SciPy", icon: "scipy" }
                ]
            },
            {
                name: "Визуализация",
                skills: [
                    { name: "Matplotlib", icon: "matplotlib" },
                    { name: "Seaborn", icon: "seaborn" }
                ]
            },
            {
                name: "Среда и утилиты",
                skills: [
                    { name: "Jupyter", icon: "jupyter" },
                    { name: "PyTest", icon: "pytest" },
                    { name: "PyYAML", icon: "yaml" }
                ]
            }
        ]
    },
    {
        title: "В процессе изучения / Планы",
        icon: "book",
        groups: [
            {
                name: "Языки и платформы",
                skills: [
                    { name: "Rust", icon: "rust" },
                    { name: "Flutter", icon: "flutter" },
                    { name: "C++ Advanced", icon: "cpp" },
                    { name: "C++ Concurrency", icon: "cpp" }
                ]
            },
            {
                name: "Графика",
                skills: [
                    { name: "Vulkan", icon: "vulkan" }
                ]
            },
            {
                name: "Инфраструктура",
                skills: [
                    { name: "GitLab CI", icon: "gitlab" },
                    { name: "Jenkins", icon: "jenkins" }
                ]
            },
            {
                name: "ML",
                skills: [
                    { name: "TensorFlow", icon: "tensorflow" }
                ]
            }
        ]
    }
];

window.skillsData = {
    icons: skillIcons,
    techLogos: techLogos,
    categories: skillCategories
};
