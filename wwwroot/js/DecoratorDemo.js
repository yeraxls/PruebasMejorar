// ===============================
// Módulo base de Personas
// ===============================
const PersonasModule = (function () {
    let personas = [];

    function agregarPersona(nombre) {
        personas.push(nombre);
        render();
    }

    function listarPersonas() {
        return personas;
    }

    // privado
    function render() {
        const lista = document.getElementById("listaPersonas");
        lista.innerHTML = "";
        personas.forEach(p => {
            const li = document.createElement("li");
            li.textContent = p;
            lista.appendChild(li);
        });
    }

    return {
        agregar: agregarPersona,
        listar: listarPersonas
    };
})();


// ===============================
// Decorador: logging + validación
// ===============================
function withLoggingAndValidation(module) {
    return {
        agregar: function (nombre) {
            if (!nombre.trim()) {
                logEvento("❌ Error: El nombre está vacío");
                return;
            }

            const existe = module.listar().includes(nombre);
            if (existe) {
                logEvento(`⚠️ Error: La persona "${nombre}" ya existe`);
                return;
            }

            logEvento(`✅ Agregando persona: ${nombre}`);
            module.agregar(nombre);
        },
        listar: function () {
            logEvento("📋 Listando personas");
            return module.listar();
        }
    };
}

// ===============================
// Función para logear en UI
// ===============================
function logEvento(mensaje) {
    const logList = document.getElementById("logEventos");
    const li = document.createElement("li");
    li.textContent = `[${new Date().toLocaleTimeString()}] ${mensaje}`;
    logList.appendChild(li);
}


// ===============================
// Uso: decoramos PersonasModule
// ===============================
const PersonasConDecorador = withLoggingAndValidation(PersonasModule);

// ===============================
// Eventos
// ===============================
document.getElementById("btnAgregarPersona").addEventListener("click", function () {
    const nombre = document.getElementById("nombrePersona").value.trim();
    PersonasConDecorador.agregar(nombre);
    document.getElementById("nombrePersona").value = "";
});
