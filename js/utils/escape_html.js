// Единая функция экранирования HTML.
// Подключается ДО всех компонентов; локальные копии в компонентах удалены,
// чтобы поведение не зависело от порядка загрузки скриптов
function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
        switch (ch) {
            case '&': return '&amp;';
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '"': return '&quot;';
            case "'": return '&#39;';
            default: return ch;
        }
    });
}

window.escapeHtml = escapeHtml;
