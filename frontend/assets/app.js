const API_USUARIOS = 'http://localhost:3001/api';
const API_PEDIDOS = 'http://localhost:3002/api';

function getToken() {
    return localStorage.getItem('token');
}

function getUsuario() {
    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
}

function setAuth(token, usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
}

function clearAuth() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

function isAuthenticated() {
    return !!getToken();
}

function redirectIfNotAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'index.html';
    }
}

function redirectIfAuth() {
    if (isAuthenticated()) {
        window.location.href = 'pedidos.html';
    }
}

function logout() {
    clearAuth();
    window.location.href = 'index.html';
}

async function apiRequest(url, options = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, { ...options, headers });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error en la solicitud');
        }

        return data;
    } catch (error) {
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            throw new Error('No se pudo conectar con el servidor');
        }
        throw error;
    }
}

async function login(email, password) {
    const data = await apiRequest(`${API_USUARIOS}/login`, {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    setAuth(data.token, data.usuario);
    return data;
}

async function register(nombre, email, password) {
    const data = await apiRequest(`${API_USUARIOS}/register`, {
        method: 'POST',
        body: JSON.stringify({ nombre, email, password })
    });
    setAuth(data.token, data.usuario);
    return data;
}

async function getPerfil(userId) {
    return await apiRequest(`${API_USUARIOS}/perfil?id=${userId}`);
}

async function crearPedido(usuario_id, descripcion, direccion) {
    return await apiRequest(`${API_PEDIDOS}/crear`, {
        method: 'POST',
        body: JSON.stringify({ usuario_id, descripcion, direccion })
    });
}

async function listarPedidos(usuario_id) {
    return await apiRequest(`${API_PEDIDOS}/listar?usuario_id=${usuario_id}`);
}

async function actualizarEstado(id, estado) {
    return await apiRequest(`${API_PEDIDOS}/estado`, {
        method: 'PUT',
        body: JSON.stringify({ id, estado })
    });
}

function showAlert(elementId, message, type = 'error') {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.className = `alert alert-${type}`;
    el.style.display = 'block';
}

function hideAlert(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.style.display = 'none';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getBadgeHTML(estado) {
    const icons = {
        'Pendiente': '🕐',
        'Enviado': '📦',
        'Recogido': '✅'
    };
    return `<span class="badge badge-${estado.toLowerCase()}">${icons[estado] || ''} ${estado}</span>`;
}

function showLoading(btnId) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Cargando...';
}

function hideLoading(btnId, text) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.disabled = false;
    btn.textContent = text || btn.textContent;
}

function escHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

const ESTADOS = ['Pendiente', 'Enviado', 'Recogido'];
