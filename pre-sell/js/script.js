let selectedNationality = '';
let selectedProvince = '';
let selectedAge = '';

function showScreen(screenId) {
    document.querySelectorAll('.card').forEach(card => card.classList.add('hidden'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.remove('hidden');
        screen.style.animation = 'none';
        screen.offsetHeight;
        screen.style.animation = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateContinueButton() {
    document.querySelectorAll('.province-btn').forEach(button => {
        button.disabled = !selectedNationality;
    });
    document.getElementById('btn-location').disabled = !(selectedNationality && selectedProvince);
}

document.querySelectorAll('.age-option-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.age-option-btn').forEach(option => option.classList.remove('selected'));
        button.classList.add('selected');
        selectedAge = button.dataset.value;
        document.getElementById('btn-age-continue').disabled = !selectedAge;
    });
});

document.getElementById('btn-age-continue').addEventListener('click', () => {
    if (!selectedAge) return;
    showScreen(selectedAge === 'eligible' ? 'screen-location' : 'screen-age-rejected');
});

document.querySelectorAll('.nationality-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.nationality-btn').forEach(option => option.classList.remove('selected'));
        button.classList.add('selected');
        selectedNationality = button.dataset.value;
        selectedProvince = '';
        document.querySelectorAll('.province-btn').forEach(option => option.classList.remove('selected'));
        updateContinueButton();
    });
});

document.querySelectorAll('.province-btn').forEach(button => {
    button.addEventListener('click', () => {
        if (!selectedNationality) return;
        document.querySelectorAll('.province-btn').forEach(option => option.classList.remove('selected'));
        button.classList.add('selected');
        selectedProvince = button.dataset.value;
        updateContinueButton();
    });
});

updateContinueButton();

document.getElementById('btn-location').addEventListener('click', () => {
    if (selectedNationality && selectedProvince) {
        const funnelUrl = new URL('../index.html', window.location.href);
        new URLSearchParams(window.location.search).forEach((value, key) => {
            funnelUrl.searchParams.set(key, value);
        });
        funnelUrl.searchParams.set('presell', 'confirmed');
        window.location.href = funnelUrl.toString();
    }
});

document.getElementById('btn-age-back').addEventListener('click', () => showScreen('screen-age'));
