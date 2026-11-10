(function () {
    const STORAGE_KEY = 'cec_usuario';

    const formLogin = document.getElementById('formLogin');
    const formRegistro = document.getElementById('formRegistro');
    const alerta = document.getElementById('alertaAuth');
    const sesionActiva = document.getElementById('sesionActiva');
    const formulariosAuth = document.getElementById('formulariosAuth');
    const nombreSesion = document.getElementById('nombreSesion');
    const emailSesion = document.getElementById('emailSesion');
    const btnCerrarSesion = document.getElementById('btnCerrarSesion');

    function mostrarAlerta(tipo, mensaje) {
        alerta.className = `alert alert-${tipo}`;
        alerta.textContent = mensaje;
        alerta.classList.remove('d-none');
    }

    function ocultarAlerta() {
        alerta.classList.add('d-none');
        alerta.textContent = '';
    }

    function guardarSesion(usuario) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
    }

    function obtenerSesion() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }

    function cerrarSesion() {
        localStorage.removeItem(STORAGE_KEY);
        sesionActiva.classList.add('d-none');
        formulariosAuth.classList.remove('d-none');
        ocultarAlerta();
    }

    function mostrarSesion(usuario) {
        nombreSesion.textContent = usuario.nombre || '';
        emailSesion.textContent = usuario.email || '';
        formulariosAuth.classList.add('d-none');
        sesionActiva.classList.remove('d-none');
        ocultarAlerta();
    }

    async function enviarJSON(url, data) {
        const resp = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const json = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            throw new Error(json.message || 'Ocurrió un error. Intenta de nuevo.');
        }
        return json;
    }

    if (formRegistro) {
        formRegistro.addEventListener('submit', async (e) => {
            e.preventDefault();
            ocultarAlerta();

            const nombre = document.getElementById('registroNombre').value.trim();
            const email = document.getElementById('registroEmail').value.trim();
            const password = document.getElementById('registroPassword').value;

            if (!nombre || !email || !password) {
                mostrarAlerta('warning', 'Por favor completa todos los campos.');
                return;
            }
            if (password.length < 6) {
                mostrarAlerta('warning', 'La contraseña debe tener al menos 6 caracteres.');
                return;
            }

            const btn = formRegistro.querySelector('button[type="submit"]');
            btn.disabled = true;
            try {
                const data = await enviarJSON('/auth/register', { nombre, email, password });
                mostrarAlerta('success', data.message || 'Cuenta creada. Ahora puedes iniciar sesión.');
                formRegistro.reset();
                const loginTab = document.getElementById('login-tab');
                if (loginTab && window.bootstrap) {
                    window.bootstrap.Tab.getOrCreateInstance(loginTab).show();
                }
                document.getElementById('loginEmail').value = email;
            } catch (err) {
                mostrarAlerta('danger', err.message);
            } finally {
                btn.disabled = false;
            }
        });
    }

    if (formLogin) {
        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();
            ocultarAlerta();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                mostrarAlerta('warning', 'Ingresa tu correo y contraseña.');
                return;
            }

            const btn = formLogin.querySelector('button[type="submit"]');
            btn.disabled = true;
            try {
                const data = await enviarJSON('/auth/login', { email, password });
                if (data.user) {
                    guardarSesion(data.user);
                    mostrarSesion(data.user);
                } else {
                    mostrarAlerta('success', data.message || 'Inicio de sesión exitoso.');
                }
            } catch (err) {
                mostrarAlerta('danger', err.message);
            } finally {
                btn.disabled = false;
            }
        });
    }

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener('click', cerrarSesion);
    }

    const sesion = obtenerSesion();
    if (sesion) {
        mostrarSesion(sesion);
    }
})();
