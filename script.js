document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const appointmentsList = document.getElementById('appointments-list');
    const filterDateInput = document.getElementById('filter-date');
    const btnFilter = document.getElementById('btn-filter');

    // Define a data de hoje no filtro de busca por padrão
    const today = new Date().toISOString().split('T')[0];
    filterDateInput.value = today;

    // Carregar agendamentos salvos ou iniciar array vazio
    let appointments = JSON.parse(localStorage.getItem('hair_appointments')) || [];

    // Função para renderizar a lista na tela
    function renderAppointments() {
        appointmentsList.innerHTML = '';
        
        const selectedDate = filterDateInput.value;
        
        // Filtra os agendamentos pela data selecionada
        const filtered = appointments.filter(app => app.date === selectedDate);

        // Ordena por horário
        filtered.sort((a, b) => a.time.localeCompare(b.time));

        if (filtered.length === 0) {
            appointmentsList.innerHTML = '<li class="empty-msg">Nenhum horário marcado para esta data.</li>';
            return;
        }

        filtered.forEach(app => {
            const li = document.createElement('li');
            li.className = 'appointment-item';
            
            li.innerHTML = `
                <div class="appointment-info">
                    <h4>${app.time} - ${app.clientName}</h4>
                    <p>Serviço: <strong>${app.service}</strong></p>
                </div>
                <button class="btn-delete" data-id="${app.id}">Desmarcar</button>
            `;
            
            appointmentsList.appendChild(li);
        });

        // Adicionar evento para os botões de deletar
        document.querySelectorAll('.btn-delete').forEach(button => {
            button.addEventListener('click', (e) => {
                const idToDelete = e.target.getAttribute('data-id');
                deleteAppointment(idToDelete);
            });
        });
    }

    // Função para adicionar agendamento
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newAppointment = {
            id: Date.now().toString(),
            clientName: document.getElementById('client-name').value,
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value
        };

        appointments.push(newAppointment);
        saveToLocalStorage();
        
        // Muda o filtro para a data do agendamento feito para visualização imediata
        filterDateInput.value = newAppointment.date;
        
        renderAppointments();
        form.reset();
    });

    // Função para deletar agendamento
    function deleteAppointment(id) {
        appointments = appointments.filter(app => app.id !== id);
        saveToLocalStorage();
        renderAppointments();
    }

    // Salvar no LocalStorage
    function saveToLocalStorage() {
        localStorage.setItem('hair_appointments', JSON.stringify(appointments));
    }

    // Filtrar por data ao clicar no botão
    btnFilter.addEventListener('click', renderAppointments);

    // Renderizar ao carregar a página pela primeira vez
    renderAppointments();
});