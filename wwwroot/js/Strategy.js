// Estrategias
const BubbleSort = {
    sort: function (arr) {
        let copia = [...arr];
        let n = copia.length;
        let intercambiado;
        do {
            intercambiado = false;
            for (let i = 0; i < n - 1; i++) {
                if (copia[i] > copia[i + 1]) {
                    [copia[i], copia[i + 1]] = [copia[i + 1], copia[i]];
                    intercambiado = true;
                }
            }
        } while (intercambiado);
        return copia;
    }
};

const InsertionSort = {
    sort: function (arr) {
        let copia = [...arr];
        for (let i = 1; i < copia.length; i++) {
            let key = copia[i];
            let j = i - 1;
            while (j >= 0 && copia[j] > key) {
                copia[j + 1] = copia[j];
                j--;
            }
            copia[j + 1] = key;
        }
        return copia;
    }
};

const QuickSort = {
    sort: function (arr) {
        if (arr.length <= 1) return arr;
        const pivot = arr[arr.length - 1];
        const left = arr.filter(x => x < pivot);
        const right = arr.filter(x => x > pivot);
        const equal = arr.filter(x => x === pivot);
        return [...QuickSort.sort(left), ...equal, ...QuickSort.sort(right)];
    }
};

// Contexto
const OrdenarContext = (function () {
    let strategy = QuickSort; // por defecto

    return {
        setStrategy: function (newStrategy) {
            strategy = newStrategy;
        },
        ordenar: function (arr) {
            return strategy.sort(arr);
        }
    };
})();

// Personas
let personas = [];

function render() {
    const ul = document.getElementById("listaPersonas");
    ul.innerHTML = "";
    personas.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p;
        li.classList.add("list-group-item");
        ul.appendChild(li);
    });
}

// Eventos
document.getElementById("btnAgregar").addEventListener("click", function () {
    const input = document.getElementById("txtPersona");
    if (input.value.trim() !== "") {
        personas.push(input.value.trim());
        personas = OrdenarContext.ordenar(personas);
        render();
        input.value = "";
    }
});

document.getElementById("btnSetBubble").addEventListener("click", function () {
    OrdenarContext.setStrategy(BubbleSort);
    alert("Se cambió a BubbleSort");
});

document.getElementById("btnSetInsertion").addEventListener("click", function () {
    OrdenarContext.setStrategy(InsertionSort);
    alert("Se cambió a InsertionSort");
});

document.getElementById("btnSetQuick").addEventListener("click", function () {
    OrdenarContext.setStrategy(QuickSort);
    alert("Se cambió a QuickSort");
});
