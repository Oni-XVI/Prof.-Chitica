/**
 * Lógica extendida con animaciones de escaneo y CLI
 */

// Efecto de escritura automática en el paso 1
function iniciarEscritura() {
    const textoIntro = "Hola, Chitica. He preparado este pequeño entorno virtual exclusivamente para la mejor docente en redes. También como agradecimiento por todo lo que nos ha ayudado en estos dos años. Al estar ya casi cerrando esta maravillosa etapa de duodécimo año, quería asegurarme de que mi reconocimiento quedara grabado en código permanente.";
    const element = document.getElementById("typed-text");
    
    if (element.innerHTML !== "") return;
    
    let index = 0;
    function escribir() {
        if (index < textoIntro.length) {
            element.innerHTML += textoIntro.charAt(index);
            index++;
            setTimeout(escribir, 20);
        }
    }
    escribir();
}

// Simulador de barra de progreso para el escaneo de red (Paso 2)
function iniciarEscaneoRed() {
    const bar = document.getElementById("scan-bar");
    const status = document.getElementById("scan-status");
    const nextBtn = document.getElementById("btn-next-scan");
    
    // Reiniciar barra
    bar.style.width = "0%";
    nextBtn.style.opacity = "0.5";
    nextBtn.style.cursor = "not-allowed";
    nextBtn.disabled = true;

    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            status.innerHTML = "&gt; [100%] ¡Escaneo completo! Ancho de banda emocional estable al máximo.";
            nextBtn.style.opacity = "1";
            nextBtn.style.cursor = "pointer";
            nextBtn.disabled = false;
        } else {
            width += 2;
            bar.style.width = width + "%";
            if (width < 40) {
                status.innerHTML = `&gt; [${width}%] Analizando rutas de aprendizaje...`;
            } else if (width < 80) {
                status.innerHTML = `&gt; [${width}%] Verificando paquetes de paciencia y dedicación...`;
            } else {
                status.innerHTML = `&gt; [${width}%] Conectando con la mejor profesora de redes...`;
            }
        }
    }, 40);
}

// Control de navegación por pasos
function nextStep(stepNumber) {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => step.classList.remove('active'));
    
    const targetStep = document.getElementById(`step-${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
        
        if (stepNumber === 1) {
            iniciarEscritura();
        } else if (stepNumber === 2) {
            iniciarEscaneoRed();
        }
    }
}

// Función interactiva para el diagnóstico de protocolos en el Paso 3
function mostrarDiagnostico(protocolo) {
    const output = document.getElementById("diagnostic-output");
    
    if (protocolo === 'ping') {
        output.innerHTML = `
            &gt; ping profesor_dedicacion -t<br>
            [ Respuesta ]: Conexión estable. 0% de paquetes perdidos a lo largo de todo el curso de redes. ¡Gracias por tanta paciencia!
        `;
    } else if (protocolo === 'gateway') {
        output.innerHTML = `
            &gt; tracert futuro_profesional<br>
            [ Éxito ]: Usted fue nuestra puerta de enlace (Gateway) principal para entender este mundo tecnológico. ¡Ruta hacia el éxito asegurada!
        `;
    } else if (protocolo === 'dns') {
        output.innerHTML = `
            &gt; nslookup orientacion_estudiantil<br>
            [ Servidor Resuelto ]: Profesora -> Tradujo conceptos complejos en pasiones claras para nuestro futuro.
        `;
    }
}

// =================================
// ANIMACIÓN DE BIENVENIDA
// =================================


// =================================
// ANIMACIÓN DE BIENVENIDA
// =================================


const welcomeMessages = [

"> Inicializando conexión segura...",


"> Activando protocolos de memoria...",


"> Buscando paquetes de aprendizaje acumulados...",


"> Verificando enlace profesor-estudiante...",


"> Analizando años de conocimiento compartido...",


"> Mentora de Redes encontrada ✓",


"> Canal de gratitud abierto ❤️"

];


let welcomeIndex = 0;


function startWelcome(){

    const text = document.getElementById("welcome-text");


    if(!text){
        console.error("No existe welcome-text");
        return;
    }



    function typeMessage(){


        if(welcomeIndex >= welcomeMessages.length){


            const success =
            document.getElementById("connection-success");


            if(success){
                success.classList.add("show");
            }


            setTimeout(()=>{

                startSystemLoader();

            },50);


            return;

        }



        let message =
        welcomeMessages[welcomeIndex];


        let position = 0;


        text.innerHTML = "";



        const typing =
        setInterval(()=>{


            text.innerHTML += 
            message.charAt(position);


            position++;



            if(position >= message.length){


                clearInterval(typing);


                welcomeIndex++;



                setTimeout(()=>{


                    typeMessage();


                },900);


            }


        },40);



    }



    typeMessage();

}



window.addEventListener(
"load",
startWelcome
);

// =================================
// CARGA DEL SISTEMA
// =================================


function startSystemLoader(){


    const loader =
    document.getElementById("system-loader");

    loader.style.display="flex";

    const progress =
    document.getElementById("loader-progress");


    const percent =
    document.getElementById("loader-percent");


    const text =
    document.getElementById("loader-text");



    let value = 0;



    const interval =
    setInterval(()=>{


        value += 2;


        progress.style.width =
        value + "%";


        percent.innerHTML =
        value + "%";



        if(value < 30){

            text.innerHTML =
            "> Cargando protocolos de red...";

        }

        else if(value < 70){

            text.innerHTML =
            "> Sincronizando recuerdos del curso...";

        }

        else if(value < 100){

            text.innerHTML =
            "> Preparando mensaje de agradecimiento...";

        }

        else{


            clearInterval(interval);


            text.innerHTML =
            "> Servidor cargado correctamente ✓";


            setTimeout(()=>{


                loader.classList.add(
                "loader-hide"
                );


                document
                .querySelector(".wrapper")
                .classList.add(
                "show-system"
                );


            },1200);


        }



    },40);


}
function endExperience(){

    document.querySelector(".wrapper").style.display="none";

    const screen=document.getElementById("goodbye-screen");

    const log=document.getElementById("goodbye-log");

    screen.classList.add("show");

    const mensajes=[

"> Cerrando conexiones activas...",

"> Guardando recuerdos...",

"> Sincronizando aprendizaje...",

"> Exportando gratitud...",

"> Cerrando servidor...",

"> Estado............... OK",

"> Gracias Chitica ❤️"

];

    let i=0;

    function escribir(){

        if(i>=mensajes.length){

            log.innerHTML += "\n\nPresione cualquier tecla para volver.";

            esperarReinicio();

            return;

        }

        log.innerHTML += mensajes[i] + "\n";

        log.scrollTop=log.scrollHeight;

        i++;

        setTimeout(escribir,800);

    }

    escribir();

}
function esperarReinicio(){

    function reiniciar(){

        location.reload();

    }



    window.addEventListener("keydown",reiniciar,{once:true});

    window.addEventListener("click",reiniciar,{once:true});

}