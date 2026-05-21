// 多语言字典配置
const i18n = {
    es: {
        menu: "Menú", book: "Reservar", lang: "CN",
        title: "Sabor Auténtico de Hong Kong", desc: "Recetas tradicionales en el corazón de Madrid.",
        btn: "Reserva tu Mesa", menuTitle: "Nuestras Especialidades",
        bookTitle: "Reserva de Mesa", name: "Nombre", guests: "Personas", submit: "Enviar Reserva"
    },
    cn: {
        menu: "特色菜单", book: "在线订座", lang: "ES",
        title: "正宗港式风味", desc: "马德里市中心的传统老香港味道。",
        btn: "立即订座", menuTitle: "主厨推荐招牌菜",
        bookTitle: "一键预约位置", name: "您的姓名", guests: "用餐人数", submit: "提交订座信息"
    }
};

// 初始化语言，优先读取URL参数 ?l=es
const urlParams = new URLSearchParams(window.location.search);
let currentLang = urlParams.get('l') === 'cn' ? 'cn' : 'es';

function updateUI() {
    const t = i18n[currentLang];
    document.getElementById('nav-menu').innerText = t.menu;
    document.getElementById('nav-book').innerText = t.book;
    document.getElementById('lang-btn').innerText = t.lang;
    document.getElementById('hero-title').innerText = t.title;
    document.getElementById('hero-desc').innerText = t.desc;
    document.getElementById('hero-btn').innerText = t.btn;
    document.getElementById('menu-title').innerText = t.menuTitle;
    document.getElementById('book-title').innerText = t.bookTitle;
    document.getElementById('form-name').placeholder = t.name;
    document.getElementById('form-guests').placeholder = t.guests;
    document.getElementById('form-btn').innerText = t.submit;
}

function toggleLang() {
    currentLang = currentLang === 'es' ? 'cn' : 'es';
    // 动态修改URL而不刷新页面，显得很高级
    window.history.pushState({}, '', `?l=${currentLang}`);
    updateUI();
}

// 极速零服务器成本订座：唤起邮件，直接把订座数据发送到老板邮箱
function handleReserve(e) {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const guests = document.getElementById('form-guests').value;
    const date = document.getElementById('form-date').value;
    
    const subject = encodeURIComponent(`Nueva Reserva - ${name}`);
    const body = encodeURIComponent(`Hola, quiero reservar una mesa.\n\nNombre: ${name}\nPersonas: ${guests}\nFecha y Hora: ${date}`);
    
    // 替换为老板的真实真实邮箱
    window.location.href = `mailto:tu-restaurante@gmail.com?subject=${subject}&body=${body}`;
}

// 首次加载页面执行更新
updateUI();