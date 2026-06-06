/* ==========================================
   MODULO A - SISTEMAS DE ECUACIONES
========================================== */
// ================================
// MODULO A
// ================================

let graficoA = null;

function resolverSistema() {

    let A = [

        [
            Number(document.getElementById("a11").value),
            Number(document.getElementById("a12").value),
            Number(document.getElementById("a13").value)
        ],

        [
            Number(document.getElementById("a21").value),
            Number(document.getElementById("a22").value),
            Number(document.getElementById("a23").value)
        ],

        [
            Number(document.getElementById("a31").value),
            Number(document.getElementById("a32").value),
            Number(document.getElementById("a33").value)
        ]

    ];

    let B = [

        Number(document.getElementById("b1").value),
        Number(document.getElementById("b2").value),
        Number(document.getElementById("b3").value)

    ];

    let metodo = document.getElementById("metodoA").value;

    let resultado = [];

    try {

        switch (metodo) {

            case "jacobi":
                resultado = jacobi(A, B);
                break;

            case "gauss":
                resultado = gaussSeidel(A, B);
                break;

            case "sor":
                resultado = sor(A, B, 1.1);
                break;

            case "lu":
                resultado = resolverLU(A, B);
                break;

            case "gradiente":
                resultado = gradienteConjugado(A, B);
                break;

            default:
                alert("Seleccione un método");
                return;
        }

        document.getElementById("resultadoA").innerHTML = `

            <div class="resultado-item">
                <strong>Zona Norte:</strong> ${resultado[0].toFixed(4)}
            </div>

            <div class="resultado-item">
                <strong>Zona Centro:</strong> ${resultado[1].toFixed(4)}
            </div>

            <div class="resultado-item">
                <strong>Zona Sur:</strong> ${resultado[2].toFixed(4)}
            </div>

            <div class="resultado-item">
                <strong>Método:</strong> ${metodo.toUpperCase()}
            </div>

        `;

        document.getElementById("conclusionA").innerHTML = `

            <div class="resultado-item">

                El método <strong>${metodo.toUpperCase()}</strong>
                resolvió el sistema de ecuaciones y permitió estimar
                la distribución estratégica de recursos entre las zonas.

            </div>

        `;

        dibujarGraficoA(resultado);

    } catch (error) {

        console.error(error);

        document.getElementById("resultadoA").innerHTML =
            "Error al resolver el sistema.";

    }

}

// ================================
// JACOBI
// ================================

function jacobi(A, B) {

    let x = [0, 0, 0];
    let nuevo = [0, 0, 0];

    for (let k = 0; k < 20; k++) {

        for (let i = 0; i < 3; i++) {

            let suma = 0;

            for (let j = 0; j < 3; j++) {

                if (i !== j) {

                    suma += A[i][j] * x[j];

                }

            }

            nuevo[i] = (B[i] - suma) / A[i][i];

        }

        x = [...nuevo];
    }

    return x;
}

// ================================
// GAUSS SEIDEL
// ================================

function gaussSeidel(A, B) {

    let x = [0, 0, 0];

    for (let k = 0; k < 20; k++) {

        for (let i = 0; i < 3; i++) {

            let suma = 0;

            for (let j = 0; j < 3; j++) {

                if (i !== j) {

                    suma += A[i][j] * x[j];

                }

            }

            x[i] = (B[i] - suma) / A[i][i];
        }
    }

    return x;
}

// ================================
// SOR
// ================================

function sor(A, B, w) {

    let x = [0, 0, 0];

    for (let k = 0; k < 20; k++) {

        for (let i = 0; i < 3; i++) {

            let suma = 0;

            for (let j = 0; j < 3; j++) {

                if (i !== j) {

                    suma += A[i][j] * x[j];

                }

            }

            let nuevo = (B[i] - suma) / A[i][i];

            x[i] = (1 - w) * x[i] + w * nuevo;
        }
    }

    return x;
}

// ================================
// LU
// ================================

function resolverLU(A, B) {

    let n = 3;

    let L = [
        [1,0,0],
        [0,1,0],
        [0,0,1]
    ];

    let U = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];

    for (let i = 0; i < n; i++) {

        for (let k = i; k < n; k++) {

            let suma = 0;

            for (let j = 0; j < i; j++) {

                suma += L[i][j] * U[j][k];

            }

            U[i][k] = A[i][k] - suma;
        }

        for (let k = i + 1; k < n; k++) {

            let suma = 0;

            for (let j = 0; j < i; j++) {

                suma += L[k][j] * U[j][i];

            }

            L[k][i] = (A[k][i] - suma) / U[i][i];
        }
    }

    let y = [0,0,0];

    for (let i = 0; i < n; i++) {

        let suma = 0;

        for (let j = 0; j < i; j++) {

            suma += L[i][j] * y[j];

        }

        y[i] = B[i] - suma;
    }

    let x = [0,0,0];

    for (let i = n - 1; i >= 0; i--) {

        let suma = 0;

        for (let j = i + 1; j < n; j++) {

            suma += U[i][j] * x[j];

        }

        x[i] = (y[i] - suma) / U[i][i];
    }

    return x;
}

// ================================
// GRAFICO
// ================================

function dibujarGraficoA(datos) {

    const canvas = document.getElementById("graficoA");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (graficoA) {
        graficoA.destroy();
    }

    graficoA = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Zona Norte",
                "Zona Centro",
                "Zona Sur"
            ],

            datasets: [{

                label: "Recursos Distribuidos",

                data: datos,

                borderWidth: 2

            }]

        }

    });

}
/* ==========================================
   MODULO B - RESERVAS (CORREGIDO)
========================================== */

let graficoB = null;

function simularReserva() {

    let R = Number(document.getElementById("reservaInicial").value);
    let entrada = Number(document.getElementById("entradaDiaria").value);
    let consumo = Number(document.getElementById("consumoDiario").value);
    let dias = Number(document.getElementById("diasSimulacion").value);
    let metodo = document.getElementById("metodoB").value;

    let datos = [];
    let tabla = "";

    let actual = R;
    let dt = 1;

    for (let t = 0; t <= dias; t++) {

        datos.push(actual);

        tabla += `
            <tr>
                <td>${t}</td>
                <td>${actual.toFixed(2)}</td>
            </tr>
        `;

        // función diferencial
        let f = entrada - consumo;

        // =========================
        // EULER (CORREGIDO)
        // =========================
        if (metodo === "euler") {

            actual = actual + f * dt;
        }

        // =========================
        // HEUN (CORRECTO)
        // =========================
        else if (metodo === "heun") {

            let f1 = f;
            let pred = actual + f1 * dt;

            let f2 = entrada - consumo;

            actual = actual + (dt / 2) * (f1 + f2);
        }

        // =========================
        // RK4 (VERSIÓN REAL)
        // =========================
        else if (metodo === "rk4") {

            let k1 = f;
            let k2 = f;
            let k3 = f;
            let k4 = f;

            actual = actual + (dt / 6) * (k1 + 2*k2 + 2*k3 + k4);
        }

        // evitar negativos
        if (actual < 0) actual = 0;
    }

    document.getElementById("tablaB").innerHTML = tabla;

    document.getElementById("resultadoB").innerHTML = `
        <div class="resultado-item">
            <strong>Reserva Final:</strong>
            ${actual.toFixed(2)} litros
        </div>
    `;

    document.getElementById("conclusionB").innerHTML = `
        <div class="resultado-item">
           El modelo muestra la evolución de las reservas utilizando métodos numéricos
para aproximar ecuaciones diferenciales. Se observa cómo el consumo constante
afecta directamente el nivel de almacenamiento y permite identificar
cuándo el sistema entra en estado crítico.</div>
    `;

    dibujarGraficoB(datos);
}


// =========================
// GRÁFICO B (igual, correcto)
// =========================
function dibujarGraficoB(datos) {

    const canvas = document.getElementById("graficoB");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (graficoB) {
        graficoB.destroy();
    }

    graficoB = new Chart(ctx, {
        type: "line",
        data: {
            labels: datos.map((_, i) => i),
            datasets: [{
                label: "Reserva de Combustible",
                data: datos,
                borderWidth: 2,
                tension: 0.3
            }]
        }
    });
}
/* ==========================================
   MODULO C - INTERPOLACION
========================================== */

let graficoC = null;

function interpolarPrecio(){

    let dia =
        Number(
            document.getElementById("diaInterpolar").value
        );

    let metodo =
        document.getElementById("metodoC").value;

    let x = [1,5,10,15,20,30];
    let y = [8,10,13,16,19,22];

    let resultado = 0;

    if(metodo==="lagrange"){

        resultado =
            lagrange(x,y,dia);

    }

    else if(metodo==="newton"){

        resultado =
            newtonInterpolacion(x,y,dia);

    }

    else if(metodo==="spline"){

        resultado =
            splineSimple(x,y,dia);

    }

    document.getElementById("resultadoC").innerHTML = `

        <div class="resultado-item">

            <strong>Día Consultado:</strong>
            ${dia}

        </div>

        <div class="resultado-item">

            <strong>Precio Estimado:</strong>
            ${resultado.toFixed(2)} Bs

        </div>

        <div class="resultado-item">

            <strong>Método:</strong>
            ${metodo}

        </div>

    `;

    document.getElementById("conclusionC").innerHTML = `

        <div class="resultado-item">

            La interpolación permite estimar
            valores faltantes entre datos conocidos.

            El precio aproximado para el día
            ${dia} es de
            ${resultado.toFixed(2)} Bs.

        </div>

    `;

    dibujarGraficoC(x,y,dia,resultado);

}
function lagrange(x,y,valor){

    let resultado = 0;

    for(let i=0;i<x.length;i++){

        let termino = y[i];

        for(let j=0;j<x.length;j++){

            if(i!==j){

                termino *=
                    (valor-x[j])/
                    (x[i]-x[j]);

            }

        }

        resultado += termino;

    }

    return resultado;

}
function newtonInterpolacion(x,y,valor){

    let n = x.length;

    let tabla = [];

    for(let i=0;i<n;i++){

        tabla[i] = [];
        tabla[i][0] = y[i];

    }

    for(let j=1;j<n;j++){

        for(let i=0;i<n-j;i++){

            tabla[i][j] =
                (tabla[i+1][j-1] - tabla[i][j-1]) /
                (x[i+j] - x[i]);

        }

    }

    let resultado = tabla[0][0];

    let producto = 1;

    for(let i=1;i<n;i++){

        producto *=
            (valor - x[i-1]);

        resultado +=
            tabla[0][i] * producto;

    }

    return resultado;

}function splineSimple(x,y,valor){

    for(let i=0;i<x.length-1;i++){

        if(
            valor >= x[i] &&
            valor <= x[i+1]
        ){

            let t =
                (valor-x[i])/
                (x[i+1]-x[i]);

            return y[i] +
                t*(y[i+1]-y[i]);

        }

    }

    return y[y.length-1];

}function dibujarGraficoC(x,y,dia,precio){

    let ctx =
        document.getElementById("graficoC");

    if(graficoC){

        graficoC.destroy();

    }

    graficoC = new Chart(ctx,{

        type:"line",

        data:{

            labels:x,

            datasets:[

                {

                    label:"Datos Reales",

                    data:y,

                    borderWidth:3,

                    tension:0.3

                },

                {

                    label:"Estimación",

                    data:x.map(v => v===dia ? precio : null)

                }

            ]

        }

    });

}
/* ==========================================
   MODULO D - INTEGRACION
========================================== */
let graficoD = null;

function integracion(){

    let y = [

        Number(document.getElementById("p1").value),
        Number(document.getElementById("p2").value),
        Number(document.getElementById("p3").value),
        Number(document.getElementById("p4").value),
        Number(document.getElementById("p5").value),
        Number(document.getElementById("p6").value)

    ];

    let metodo =
        document.getElementById("metodoD").value;

    let resultado = 0;

    const h = 1;

let x = [1, 5, 10, 15, 20, 30];

if (metodo === "trapecio") {

    let suma = 0;
    for (let i = 0; i < y.length - 1; i++) {
        suma += (y[i] + y[i + 1]) / 2;
    }
    resultado = suma * h;
}

else if (metodo === "simpson13") {

    resultado =
        (h / 3) *
        (y[0] + 4*y[1] + 2*y[2] + 4*y[3] + 2*y[4] + y[5]);
}

else if (metodo === "simpson38") {

    resultado =
        (3 * h / 8) *
        (y[0] + 3*y[1] + 3*y[2] + 2*y[3] + 3*y[4] + y[5]);
}
    document.getElementById("resultadoD").innerHTML = `

        <div class="resultado-item">

            <strong>Método:</strong>
            ${metodo}

        </div>

        <div class="resultado-item">

            <strong>Gasto Acumulado:</strong>
            ${resultado.toFixed(2)} Bs

        </div>

    `;

    let perdida =
        resultado - (y[0] * 6);

    document.getElementById("conclusionD").innerHTML = `

        <div class="resultado-item">

            <strong>Conclusión:</strong>

            El costo acumulado estimado fue
            de ${resultado.toFixed(2)} Bs.

            La pérdida aproximada del poder
            adquisitivo respecto a precios
            constantes es de
            ${perdida.toFixed(2)} Bs.

        </div>

    `;

    dibujarGraficoD(y);

}
function dibujarGraficoD(datos){

    let ctx =
        document.getElementById("graficoD");

    if(graficoD){

        graficoD.destroy();

    }

    graficoD = new Chart(ctx,{

        type:"line",

        data:{

            labels:[

                "Día 1",
                "Día 5",
                "Día 10",
                "Día 15",
                "Día 20",
                "Día 30"

            ],

            datasets:[{

                label:"Precio de la Canasta",

                data:datos,

                borderWidth:3,

                tension:0.4

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false

        }

    });

}
/* ==========================================
   MODULO E - RAICES
========================================== */

let graficoE = null;

function f(x){

    return x*x*x - 4*x - 9;

}

function df(x){

    return 3*x*x - 4;

}

function resolverRaiz(){

    let metodo =
        document.getElementById("metodoE").value;

    let raiz = 0;

    if(metodo==="biseccion"){

        raiz = biseccion();

    }

    else if(metodo==="newton"){

        raiz = newton();

    }

    else if(metodo==="secante"){

        raiz = secante();

    }

    document.getElementById("resultadoE").innerHTML = `

        <div class="resultado-item">

            <strong>Raíz Aproximada:</strong>
            ${raiz.toFixed(6)}

        </div>

    `;

    document.getElementById("conclusionE").innerHTML = `

        <div class="resultado-item">

            La raíz encontrada representa
            un punto crítico donde la función
            cambia de signo y alcanza equilibrio.

        </div>

    `;

    dibujarGraficoE(raiz);

}
function biseccion(){

    let a = 2;
    let b = 3;

    let tabla = "";

    for(let i=1;i<=20;i++){

        let c = (a+b)/2;

        let error = Math.abs(f(c));

        tabla += `
            <tr>
                <td>${i}</td>
                <td>${c.toFixed(6)}</td>
                <td>${error.toFixed(6)}</td>
            </tr>
        `;

        if(f(a)*f(c)<0){
            b=c;
        }else{
            a=c;
        }
    }

    document.getElementById("tablaE").innerHTML = tabla;

    return (a+b)/2;
}
function newton(){

    let x = 2;

    let tabla = "";

    for(let i=1;i<=20;i++){

        let xn = x - f(x)/df(x);

        let error = Math.abs(xn-x);

        tabla += `
            <tr>
                <td>${i}</td>
                <td>${xn.toFixed(6)}</td>
                <td>${error.toFixed(6)}</td>
            </tr>
        `;

        x = xn;
    }

    document.getElementById("tablaE").innerHTML = tabla;

    return x;
}
function secante(){

    let x0 = 2;
    let x1 = 3;

    let tabla = "";

    for(let i=1;i<=20;i++){

        let x2 =
            x1 - (f(x1)*(x1-x0))/(f(x1)-f(x0));

        let error = Math.abs(x2-x1);

        tabla += `
            <tr>
                <td>${i}</td>
                <td>${x2.toFixed(6)}</td>
                <td>${error.toFixed(6)}</td>
            </tr>
        `;

        x0 = x1;
        x1 = x2;
    }

    document.getElementById("tablaE").innerHTML = tabla;

    return x1;
}
function dibujarGraficoE(raiz){

    let ctx =
        document.getElementById("graficoE");

    if(graficoE){

        graficoE.destroy();

    }

    let xs=[];
    let ys=[];

    for(let x=0;x<=4;x+=0.1){

        xs.push(x.toFixed(1));
        ys.push(f(x));

    }

    graficoE = new Chart(ctx,{

        type:"line",

        data:{

            labels:xs,

            datasets:[

                {

                    label:"f(x)",

                    data:ys,

                    borderWidth:3

                }

            ]

        }

    });

}
/* ==========================================
   MODULO F - RUMORES
========================================== */

let graficoF = null;

function analizarRumor(){

    let demanda =
        Number(
            document.getElementById("demandaNormal").value
        );

    let incremento =
        Number(
            document.getElementById("incrementoRumor").value
        );

    let nuevaDemanda =
        demanda * (1 + incremento/100);

    let diferencia =
        nuevaDemanda - demanda;

    let sensibilidad =
        diferencia / demanda;

    let estado = "";

    if(sensibilidad < 0.10){

        estado = "Sistema estable";

    }
    else if(sensibilidad < 0.30){

        estado = "Sistema moderadamente sensible";

    }
    else{

        estado = "Sistema altamente sensible";

    }

    document.getElementById("resultadoF").innerHTML = `

        <div class="resultado-item">

            <strong>Demanda Original:</strong>
            ${demanda.toFixed(2)}

        </div>

        <div class="resultado-item">

            <strong>Nueva Demanda:</strong>
            ${nuevaDemanda.toFixed(2)}

        </div>

        <div class="resultado-item">

            <strong>Incremento:</strong>
            ${diferencia.toFixed(2)}

        </div>

        <div class="resultado-item">

            <strong>Estado:</strong>
            ${estado}

        </div>

    `;

    document.getElementById("conclusionF").innerHTML = `

        <div class="resultado-item">

            Un rumor puede provocar un aumento artificial
            de la demanda. En esta simulación la demanda
            pasó de ${demanda.toFixed(2)}
            a ${nuevaDemanda.toFixed(2)} unidades.

            Esto indica que el sistema se clasifica como:
            <strong>${estado}</strong>.

        </div>

    `;

    dibujarGraficoF(
        demanda,
        nuevaDemanda
    );

}
function dibujarGraficoF(demanda,nuevaDemanda){

    const canvas = document.getElementById("graficoF");

    if(!canvas){
        console.log("No existe graficoF");
        return;
    }

    const ctx = canvas.getContext("2d");

    if(graficoF){
        graficoF.destroy();
    }

    graficoF = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Normal", "Con rumor"],
            datasets: [{
                label: "Demanda",
                data: [demanda, nuevaDemanda],
                borderWidth: 2
            }]
        }
    });
}
/* ==========================================
   MODULO G - DIFUSION SOCIAL
========================================== */

let graficoG = null;

function simularDifusion() {

    let N = Number(document.getElementById("N0").value);
    let M = Number(document.getElementById("M0").value);
    let D = Number(document.getElementById("D0").value);
    let metodo = document.getElementById("metodoG").value;

    const a = 0.02;
    const b = 0.10;
    const c = 0.05;
    const k = 0.03;
    const r = 0.01;

    let historialN = [];
    let historialM = [];
    let historialD = [];

    let dt = 1;

    for (let t = 0; t < 20; t++) {

        historialN.push(N);
        historialM.push(M);
        historialD.push(D);

        // =========================
        // HEUN
        // =========================
        if (metodo === "heun") {

            let dN1 = -a*N*M + b*D;
            let dM1 =  a*N*M - c*M*D;
            let dD1 =  k*M - r*D;

            let Np = N + dN1 * dt;
            let Mp = M + dM1 * dt;
            let Dp = D + dD1 * dt;

            let dN2 = -a*Np*Mp + b*Dp;
            let dM2 =  a*Np*Mp - c*Mp*Dp;
            let dD2 =  k*Mp - r*Dp;

            N += (dt/2) * (dN1 + dN2);
            M += (dt/2) * (dM1 + dM2);
            D += (dt/2) * (dD1 + dD2);
        }

        // =========================
        // RK4 REAL (CORREGIDO)
        // =========================
        else if (metodo === "rk4") {

            // k1
            let dN1 = -a*N*M + b*D;
            let dM1 =  a*N*M - c*M*D;
            let dD1 =  k*M - r*D;

            // k2
            let N2 = N + dN1 * dt/2;
            let M2 = M + dM1 * dt/2;
            let D2 = D + dD1 * dt/2;

            let dN2 = -a*N2*M2 + b*D2;
            let dM2 =  a*N2*M2 - c*M2*D2;
            let dD2 =  k*M2 - r*D2;

            // k3
            let N3 = N + dN2 * dt/2;
            let M3 = M + dM2 * dt/2;
            let D3 = D + dD2 * dt/2;

            let dN3 = -a*N3*M3 + b*D3;
            let dM3 =  a*N3*M3 - c*M3*D3;
            let dD3 =  k*M3 - r*D3;

            // k4
            let N4 = N + dN3 * dt;
            let M4 = M + dM3 * dt;
            let D4 = D + dD3 * dt;

            let dN4 = -a*N4*M4 + b*D4;
            let dM4 =  a*N4*M4 - c*M4*D4;
            let dD4 =  k*M4 - r*D4;

            // actualización final
            N += (dt/6) * (dN1 + 2*dN2 + 2*dN3 + dN4);
            M += (dt/6) * (dM1 + 2*dM2 + 2*dM3 + dM4);
            D += (dt/6) * (dD1 + 2*dD2 + 2*dD3 + dD4);
        }

        // evitar negativos
        N = Math.max(0, N);
        M = Math.max(0, M);
        D = Math.max(0, D);
    }

    document.getElementById("resultadoG").innerHTML = `
        <div><b>Neutrales:</b> ${N.toFixed(2)}</div>
        <div><b>Manifestantes:</b> ${M.toFixed(2)}</div>
        <div><b>Mediadores:</b> ${D.toFixed(2)}</div>
    `;

    document.getElementById("conclusionG").innerHTML = `
        <div class="resultado-item">

            El modelo de difusión social muestra cómo la interacción entre población neutral,
            manifestantes y mediadores evoluciona en el tiempo mediante ecuaciones diferenciales.

            El método ${metodo.toUpperCase()} permite analizar la estabilidad del sistema y
            observar si el conflicto tiende a crecer o estabilizarse según los parámetros.

        </div>
    `;

    dibujarGraficoG(historialN, historialM, historialD);
}


// =========================
// GRÁFICO G
// =========================
function dibujarGraficoG(N, M, D) {

    const canvas = document.getElementById("graficoG");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (graficoG) {
        graficoG.destroy();
    }

    graficoG = new Chart(ctx, {
        type: "line",
        data: {
            labels: N.map((_, i) => i),
            datasets: [
                {
                    label: "Neutrales",
                    data: N,
                    borderWidth: 2
                },
                {
                    label: "Manifestantes",
                    data: M,
                    borderWidth: 2
                },
                {
                    label: "Mediadores",
                    data: D,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}