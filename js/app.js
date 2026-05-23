document.addEventListener('DOMContentLoaded', () => {
    const btnSave = document.getElementById('btn-save');
    const hoursInput = document.getElementById('hours-input');
    const logList = document.getElementById('log-list');
    let isFirstRecord = true;
    btnSave.addEventListener('click', () => {
        const hoursValue = hoursInput.value.trim();
        const hours = Number(hoursValue);
        if (hoursValue === '' || Number.isNaN(hours) || hours < 0 || hours > 24) {
            alert('Por favor, ingresa un número válido de horas entre 0 y 24.');
            return;
        }
        if (isFirstRecord) {
            logList.innerHTML = '';
            isFirstRecord = false;
        }
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateString = now.toLocaleDateString();
        const li = document.createElement('li');
        li.className = 'md-list-item';
        li.innerHTML = `
            <span class="material-icons text-muted icon-margin" style="font-size: 20px;">check_circle</span>
            <div>
                <strong>${hours} horas</strong> de sueño registradas el ${dateString} a las ${timeString}.
            </div>
        `;
        logList.insertBefore(li, logList.firstChild);
        hoursInput.value = '';
    });
});
