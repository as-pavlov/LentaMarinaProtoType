let currentCabinet = 'screen-to';
let previousScreen = null;

function parseDate(dateStr) {
    const [d, m, y] = dateStr.split('.');
    return new Date(y, m - 1, d);
}

const cabinetTitles = {
    'screen-to': 'Кабинет Специалиста ТО',
    'screen-supplier': 'Кабинет Поставщика',
    'screen-commerce': 'Кабинет Коммерческой службы',
    'screen-approver': 'Кабинет Согласующего СЗ по ЦР',
    'screen-cpu': 'Кабинет ЦПУ',
    'screen-tk': 'Кабинет Сотрудника ТК',
    'screen-eo': 'Кабинет Единого Окна',
    'screen-detail': 'Карточка НП',
    'screen-archive-reeval': 'Архив переоценки',
    'screen-reports': 'Отчёты по документам ФС',
    'screen-dashboard': 'Dashboard процесса НП',
    'screen-archive': 'Архив НП'
};

const cabinetUsers = {
    'screen-to': { name: 'Иванов И.А.', role: 'Специалист по товарному учету' },
    'screen-supplier': { name: 'ООО «Молочный край»', role: 'Поставщик' },
    'screen-commerce': { name: 'Петрова М.С.', role: 'Коммерческая служба' },
    'screen-cpu': { name: 'Сидоров К.В.', role: 'Специалист Центра первичного учета' },
    'screen-tk': { name: 'Козлов А.П.', role: 'Сотрудник ТК' },
    'screen-eo': { name: 'Смирнова Е.Н.', role: 'Специалист Единого Окна' },
    'screen-approver': { name: 'Директоров А.В.', role: 'Согласующий СЗ по ЦР' }
};

const mockNP = [
    { id:'NP-1001', date:'15.01.2026', supplier:'ООО «Молочный край»', product:'Молоко 3.2% 1л', amount:'125 400', type:'Ценовое', status:'Обнаружено ЦР', statusClass:'badge-cr', days:'3 дня', resp:'Иванов И.А.', portal:'Да', changed:true, gz:'ГЗ-Молоко', priceSap:'42.50', priceSup:'45.00', diff:'+2.50', sz:'—', request:'Запрос документов' },
    { id:'NP-1002', date:'15.01.2026', supplier:'ООО «Хлебозавод №5»', product:'Хлеб белый 500г', amount:'45 200', type:'Документальное', status:'Некорректные документы', statusClass:'badge-docs', days:'5 дней', resp:'Иванов И.А.', portal:'Да', changed:false, gz:'ГЗ-Хлеб', priceSap:'28.00', priceSup:'28.00', diff:'0', sz:'—', request:'—' },
    { id:'NP-1003', date:'14.01.2026', supplier:'ООО «Мясокомбинат»', product:'Колбаса Докторская 400г', amount:'312 800', type:'Ценовое', status:'Анализ ЦР ком службой', statusClass:'badge-pending', days:'4 дня', resp:'Петрова М.С.', portal:'Да', changed:true, gz:'ГЗ-Мясо', priceSap:'189.00', priceSup:'210.00', diff:'+21.00', sz:'СЗ-001', request:'—' },
    { id:'NP-1004', date:'13.01.2026', supplier:'ООО «Кондитер»', product:'Печенье Юбилейное 200г', amount:'78 600', type:'Ценовое', status:'Поставка на рассмотрении', statusClass:'badge-pending', days:'6 дней', resp:'Петрова М.С.', portal:'Да', changed:false, gz:'ГЗ-Кондитерка', priceSap:'65.00', priceSup:'72.00', diff:'+7.00', sz:'СЗ-002', request:'—' },
    { id:'NP-1005', date:'12.01.2026', supplier:'ООО «Молочный край»', product:'Сметана 20% 400г', amount:'56 300', type:'Документальное', status:'Запрос доп информации', statusClass:'badge-docs', days:'7 дней', resp:'Иванов И.А.', portal:'Да', changed:true, gz:'ГЗ-Молоко', priceSap:'55.00', priceSup:'55.00', diff:'0', sz:'—', request:'Запрос в ТК' },
    { id:'NP-1006', date:'16.01.2026', supplier:'ООО «Рыбный двор»', product:'Сёмга с/с 1кг', amount:'890 000', type:'Ценовое', status:'Не подтверждено ЦР поставщиком', statusClass:'badge-cr', days:'2 дня', resp:'Иванов И.А.', portal:'Нет', changed:false, gz:'ГЗ-Рыба', priceSap:'850.00', priceSup:'920.00', diff:'+70.00', sz:'—', request:'—' },
    { id:'NP-1007', date:'10.01.2026', supplier:'ООО «Овощная база»', product:'Картофель 1кг', amount:'23 100', type:'Документальное', status:'Включено в СЗ', statusClass:'badge-manual', days:'9 дней', resp:'Сидоров К.В.', portal:'Да', changed:false, gz:'ГЗ-Овощи', priceSap:'18.00', priceSup:'18.00', diff:'0', sz:'СЗ-003', request:'—' },
    { id:'NP-1008', date:'11.01.2026', supplier:'ООО «Напитки+»', product:'Сок яблочный 1л', amount:'67 500', type:'Ценовое', status:'Согласовано сторно ЦР', statusClass:'badge-ok', days:'8 дней', resp:'Петрова М.С.', portal:'Да', changed:true, gz:'ГЗ-Напитки', priceSap:'45.00', priceSup:'52.00', diff:'+7.00', sz:'СЗ-004', request:'—' }
];

const usScreenMap = {
    'US-001': { screen: 'screen-supplier', modal: null, label: 'Реестр НП в ЛК поставщика' },
    'US-002': { screen: 'screen-supplier', modal: null, label: 'Обновление реестра НП (поставщик)' },
    'US-003': { screen: 'screen-to', modal: null, label: 'Реестр НП в ЛК специалиста ТО' },
    'US-004': { screen: 'screen-to', modal: null, label: 'Обновление реестра НП (специалист ТО)' },
    'US-005': { screen: 'screen-to', modal: 'modal-upload', label: 'Загрузка документов' },
    'US-006': { screen: 'screen-detail', modal: null, label: 'Обмен сообщениями (внешний чат)' },
    'US-007': { screen: 'screen-detail', modal: null, label: 'Обмен сообщениями (внутренний чат)' },
    'US-008': { screen: 'screen-to', modal: 'modal-request', label: 'Задачи в смежные отделы' },
    'US-009': { screen: 'screen-to', modal: 'modal-request', label: 'Задачи по маршруту' },
    'US-010': { screen: 'screen-commerce', modal: 'modal-upload', label: 'Загрузка документов (КС)' },
    'US-011': { screen: 'screen-commerce', modal: 'modal-status', label: 'Согласования на портале' },
    'US-012': { screen: 'screen-commerce', modal: null, label: 'Автоформирование документов' },
    'US-013': { screen: 'screen-commerce', modal: null, label: 'Автоформирование пакетов' },
    'US-014': { screen: 'screen-commerce', modal: null, label: 'Автогруппировка и отправка' },
    'US-015': { screen: 'screen-commerce', modal: null, label: 'Группировка по критериям' },
    'US-016': { screen: 'screen-to', modal: 'modal-notif', label: 'Уведомления' },
    'US-017': { screen: 'screen-to', modal: null, label: 'Отчётность по документам ФС' },
    'US-018': { screen: 'screen-to', modal: null, label: 'SLA отчётность' },
    'US-019': { screen: 'screen-detail', modal: null, label: 'История изменений' },
    'US-020': { screen: 'screen-detail', modal: null, label: 'Архив с поиском' },
    'US-021': { screen: 'screen-to', modal: 'modal-import', label: 'Массовая выгрузка Excel' },
    'US-022': { screen: 'screen-archive-reeval', modal: null, label: 'Архив переоценки' }
};

function handleDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const us = params.get('us');
    const screen = params.get('screen');
    const modal = params.get('modal');

    if (us && usScreenMap[us]) {
        const mapping = usScreenMap[us];
        navigateToScreen(mapping.screen);
        if (mapping.modal) {
            setTimeout(() => openModal(mapping.modal), 300);
        }
        showUsIndicator(us, mapping.label);
        return;
    }

    if (screen) {
        navigateToScreen(screen);
        if (modal) {
            setTimeout(() => openModal(modal), 300);
        }
        return;
    }
}

function navigateToScreen(screenId) {
    if (screenId === 'screen-detail') {
        viewDetail('NP-1001');
        return;
    }
    if (screenId === 'screen-archive-reeval') {
        showScreen(screenId);
        return;
    }
    switchCabinet(screenId);
}

function showUsIndicator(usId, label) {
    let panel = document.getElementById('us-nav-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.id = 'us-nav-panel';
        panel.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;z-index:10000;font-size:13px;box-shadow:0 -4px 20px rgba(0,0,0,0.15);backdrop-filter:blur(12px);';
        document.body.appendChild(panel);
    }

    const usKeys = Object.keys(usScreenMap);
    const currentIdx = usKeys.indexOf(usId);
    const prevUs = currentIdx > 0 ? usKeys[currentIdx - 1] : null;
    const nextUs = currentIdx < usKeys.length - 1 ? usKeys[currentIdx + 1] : null;

    panel.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
            ${prevUs ? `<button onclick="goToUs('${prevUs}')" style="background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.15);padding:6px 14px;border-radius:8px;cursor:pointer;font-size:12px;font-family:inherit;transition:all 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">\u2190 ${prevUs}</button>` : '<span style="width:90px;"></span>'}
        </div>
        <div style="text-align:center;">
            <strong style="font-size:14px;letter-spacing:-0.02em;">${usId}</strong>
            <span style="opacity:0.7;margin-left:8px;font-weight:400;">${label}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
            ${nextUs ? `<button onclick="goToUs('${nextUs}')" style="background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.15);padding:6px 14px;border-radius:8px;cursor:pointer;font-size:12px;font-family:inherit;transition:all 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">${nextUs} \u2192</button>` : '<span style="width:90px;"></span>'}
            <select onchange="goToUs(this.value)" style="background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.15);padding:6px 10px;border-radius:8px;font-size:11px;font-family:inherit;cursor:pointer;">
                ${usKeys.map(k => `<option value="${k}" ${k === usId ? 'selected' : ''} style="background:#312e81;color:#fff;">${k}: ${usScreenMap[k].label}</option>`).join('')}
            </select>
            <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background:none;color:#fff;border:none;cursor:pointer;font-size:18px;opacity:0.5;transition:opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.5'" title="Закрыть панель">\u2715</button>
        </div>
    `;
}

function goToUs(usId) {
    if (!usScreenMap[usId]) return;
    const mapping = usScreenMap[usId];

    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('show'));

    navigateToScreen(mapping.screen);
    if (mapping.modal) {
        setTimeout(() => openModal(mapping.modal), 300);
    }
    showUsIndicator(usId, mapping.label);

    const newUrl = window.location.pathname + '?us=' + usId;
    window.history.replaceState(null, '', newUrl);
}

document.addEventListener('DOMContentLoaded', function() {
    renderAllTables();
    handleDeepLink();
    initModalOverlayClose();
    initKeyboardShortcuts();
    animateStatCards();
});

function initModalOverlayClose() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });
}

function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
        }
    });
}

function animateStatCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = (index * 80) + 'ms';
                entry.target.classList.add('stat-animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.stat-card').forEach(card => observer.observe(card));
}

function renderAllTables() {
    renderTableTO();
    renderTableSupplier();
    renderTableCommerce();
    renderTableCPU();
    renderTableTK();
    renderTableEO();
}

function renderTableTO() {
    const tbody = document.getElementById('tbody-to');
    tbody.innerHTML = mockNP.map(np => `
        <tr class="${np.changed ? 'highlight' : ''}">
            <td><input type="checkbox" class="row-cb-to"></td>
            <td>${np.changed ? '<span class="change-icon" title="Есть изменения"></span>' : ''}</td>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>${np.date}</td>
            <td>${np.supplier}</td>
            <td>${np.product}</td>
            <td>${np.amount}</td>
            <td>${np.type}</td>
            <td><span class="badge ${np.statusClass}">${np.status}</span></td>
            <td>${np.days}</td>
            <td>${np.resp}</td>
            <td>${np.portal}</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Отправить запрос" onclick="openModal('modal-request')">✉️</button>
                <button title="Чат" onclick="viewDetail('${np.id}')">💬</button>
            </td>
        </tr>
    `).join('');
}

function renderTableSupplier() {
    const tbody = document.getElementById('tbody-supplier');
    const supplierNP = mockNP.filter(np => np.supplier === 'ООО «Молочный край»')
        .sort((a, b) => parseDate(a.date) - parseDate(b.date));
    tbody.innerHTML = supplierNP.map(np => `
        <tr class="${np.changed ? 'highlight' : ''}">
            <td><input type="checkbox" class="row-cb-supplier"></td>
            <td>${np.changed ? '<span class="change-icon" title="Есть изменения"></span>' : ''}</td>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>${np.date}</td>
            <td>${np.product}</td>
            <td>${np.amount}</td>
            <td>${np.type}</td>
            <td><span class="badge ${np.statusClass}">${np.status}</span></td>
            <td>${np.request}</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Загрузить документ" onclick="openModal('modal-upload')">📎</button>
                <button title="Чат" onclick="viewDetail('${np.id}')">💬</button>
            </td>
        </tr>
    `).join('');
}

function renderTableCommerce() {
    const tbody = document.getElementById('tbody-commerce');
    const crNP = mockNP.filter(np => np.type === 'Ценовое');
    tbody.innerHTML = crNP.map(np => `
        <tr class="${np.changed ? 'highlight' : ''}">
            <td><input type="checkbox" class="row-cb-commerce"></td>
            <td>${np.changed ? '<span class="change-icon" title="Есть изменения"></span>' : ''}</td>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>${np.date}</td>
            <td>${np.supplier}</td>
            <td>${np.product}</td>
            <td>${np.priceSap}</td>
            <td>${np.priceSup}</td>
            <td style="color:var(--error);font-weight:600;">${np.diff}</td>
            <td>${np.gz}</td>
            <td><span class="badge ${np.statusClass}">${np.status}</span></td>
            <td>${np.sz}</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Запрос" onclick="openModal('modal-request')">✉️</button>
                <button title="Чат" onclick="viewDetail('${np.id}')">💬</button>
            </td>
        </tr>
    `).join('');
}

function renderTableCPU() {
    const tbody = document.getElementById('tbody-cpu');
    const cpuNP = mockNP.filter(np => np.sz !== '—');
    tbody.innerHTML = cpuNP.map(np => `
        <tr>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>${np.date}</td>
            <td>${np.supplier}</td>
            <td>${np.type === 'Ценовое' ? 'Сторнирование ЦР' : 'Фактурирование вручную'}</td>
            <td>${np.sz}</td>
            <td><span class="badge ${np.statusClass}">${np.status}</span></td>
            <td>📄 2 файла</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Документы" onclick="openModal('modal-upload')">📎</button>
            </td>
        </tr>
    `).join('');
}

function renderTableTK() {
    const tbody = document.getElementById('tbody-tk');
    const tkNP = [mockNP[4]];
    tbody.innerHTML = tkNP.map(np => `
        <tr>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>13.01.2026</td>
            <td>${np.supplier}</td>
            <td>${np.product}</td>
            <td>Подтверждение приёмки товара, проверка документов</td>
            <td style="color:var(--error);font-weight:600;">Просрочено (7 дн.)</td>
            <td>📄 1 файл</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Загрузить документ" onclick="openModal('modal-upload')">📎</button>
                <button title="Чат" onclick="viewDetail('${np.id}')">💬</button>
            </td>
        </tr>
    `).join('');
}

function renderTableEO() {
    const tbody = document.getElementById('tbody-eo');
    const eoNP = [mockNP[4], mockNP[1]];
    tbody.innerHTML = eoNP.map(np => `
        <tr>
            <td><a href="#" onclick="viewDetail('${np.id}');return false;">${np.id}</a></td>
            <td>14.01.2026</td>
            <td>${np.supplier}</td>
            <td>${np.product}</td>
            <td>Уточнение по документам, проверка комплектности</td>
            <td>3 дня</td>
            <td>📄 1 файл</td>
            <td class="row-actions">
                <button title="Просмотр" onclick="viewDetail('${np.id}')">👁️</button>
                <button title="Загрузить документ" onclick="openModal('modal-upload')">📎</button>
                <button title="Чат" onclick="viewDetail('${np.id}')">💬</button>
            </td>
        </tr>
    `).join('');
}

function switchCabinet(screenId) {
    currentCabinet = screenId;
    showScreen(screenId);

    document.querySelectorAll('.sidebar-nav button').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.sidebar-nav button[data-screen="${screenId}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    const user = cabinetUsers[screenId];
    if (user) {
        document.getElementById('current-user-name').textContent = user.name;
        document.getElementById('current-user-role').textContent = user.role;
    }

    if (window.innerWidth < 768) {
        document.getElementById('sidebar').classList.remove('open');
    }
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) screen.classList.add('active');
    document.getElementById('page-title').textContent = cabinetTitles[screenId] || 'Портал поставщика';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function viewDetail(npId) {
    previousScreen = currentCabinet;
    const np = mockNP.find(n => n.id === npId) || mockNP[0];
    document.getElementById('detail-np-id').textContent = np.id;
    document.getElementById('d-date').textContent = np.date;
    document.getElementById('d-supplier').textContent = np.supplier;
    document.getElementById('d-product').textContent = np.product;
    document.getElementById('d-amount').textContent = np.amount + ' ₽';
    document.getElementById('d-type').textContent = np.type;
    document.getElementById('d-status').textContent = np.status;
    document.getElementById('d-status').className = 'badge ' + np.statusClass;
    document.getElementById('d-order').textContent = '4500012345';
    document.getElementById('d-price-sap').textContent = np.priceSap + ' ₽';
    document.getElementById('d-price-sup').textContent = np.priceSup + ' ₽';
    document.getElementById('d-days').textContent = np.days;
    document.getElementById('d-resp').textContent = np.resp;
    document.getElementById('d-portal').textContent = np.portal;
    showScreen('screen-detail');
}

function goBackFromDetail() {
    showScreen(previousScreen || currentCabinet);
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function openModal(id) {
    const overlay = document.getElementById(id);
    overlay.classList.add('show');
    const modal = overlay.querySelector('.modal');
    if (modal) {
        modal.style.animation = 'none';
        modal.offsetHeight;
        modal.style.animation = '';
    }
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

function toggleAll(masterCb, tableId) {
    const cbs = document.querySelectorAll(`.row-cb-${tableId}`);
    cbs.forEach(cb => cb.checked = masterCb.checked);
}

function setFilter(el, filter) {
    el.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
}

function filterTable(tableId) {
    const input = document.getElementById('search-' + tableId);
    if (!input) return;
    const query = input.value.toLowerCase();
    const table = document.getElementById('table-' + tableId);
    if (!table) return;
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
    });
}

function exportExcel() {
    showToast('Выгрузка в Excel запущена. Файл будет скачан автоматически.', 'success');
}

function duplicateRequest() {
    showToast('Запрос дублирован и отправлен повторно.', 'info');
}

function sendChatMessage() {
    const input = document.getElementById('chat-input-field');
    const text = input.value.trim();
    if (!text) return;
    const messages = document.getElementById('chat-messages');
    const now = new Date();
    const timeStr = now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'});
    const user = cabinetUsers[currentCabinet];
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg outgoing';
    msgDiv.innerHTML = `${text}<div class="msg-meta">${user ? user.name : 'Вы'} · ${timeStr}</div>`;
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
    input.value = '';
}

function showToast(message, type) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    const colors = {
        success: { bg: '#d1fae5', border: '#10b981', text: '#065f46', icon: '✅' },
        error: { bg: '#fee2e2', border: '#ef4444', text: '#991b1b', icon: '❌' },
        info: { bg: '#dbeafe', border: '#3b82f6', text: '#1e40af', icon: 'ℹ️' },
        warning: { bg: '#fef3c7', border: '#f59e0b', text: '#92400e', icon: '⚠️' }
    };
    const c = colors[type] || colors.info;
    toast.style.cssText = `
        position:fixed;top:80px;right:28px;z-index:9999;
        background:${c.bg};border:1px solid ${c.border};color:${c.text};
        padding:14px 20px;border-radius:12px;font-size:13.5px;font-weight:500;
        box-shadow:0 8px 24px rgba(0,0,0,0.12);
        display:flex;align-items:center;gap:10px;
        animation:slideInRight 0.4s cubic-bezier(0.16,1,0.3,1);
        font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
        max-width:400px;
    `;
    toast.innerHTML = `<span style="font-size:16px;">${c.icon}</span>${message}`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes slideInRight {
        from { opacity:0; transform:translateX(40px); }
        to { opacity:1; transform:translateX(0); }
    }
    @keyframes slideOutRight {
        from { opacity:1; transform:translateX(0); }
        to { opacity:0; transform:translateX(40px); }
    }
    .stat-animate {
        animation: slideUp 0.5s cubic-bezier(0.16,1,0.3,1) both;
    }
    @keyframes slideUp {
        from { opacity:0; transform:translateY(16px); }
        to { opacity:1; transform:translateY(0); }
    }
`;
document.head.appendChild(toastStyles);
