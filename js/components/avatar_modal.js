// Модальное окно для аватара в секции "Обо мне"
function openImageModal(src) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    if (!modal || !modalImg || !src) return;
    modalImg.src = src;
    modal.style.display = 'block';
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) modal.style.display = 'none';
}

document.addEventListener('click', function (e) {
    const avatar = e.target.closest('.avatar-image');
    if (avatar) {
        openImageModal(avatar.src);
        return;
    }
    if (e.target.closest('.modal-close')) {
        closeImageModal();
        return;
    }
    if (e.target.id === 'imageModal') {
        closeImageModal();
    }
});
