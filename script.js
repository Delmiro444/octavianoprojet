/* =========================================================
   MENU HAMBÚRGUER
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = document.querySelector(".close-menu");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

function abrirMenu() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    sidebar.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function fecharMenu() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    sidebar.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

if (menuToggle && sidebar && overlay) {
    menuToggle.addEventListener("click", abrirMenu);
}

if (closeMenu) {
    closeMenu.addEventListener("click", fecharMenu);
}

if (overlay) {
    overlay.addEventListener("click", fecharMenu);
}

/* Fecha o menu com a tecla Esc */
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("active")) {
        fecharMenu();
    }
});

/* Fecha o menu quando clicar num link */

document.querySelectorAll(".sidebar-link").forEach(link => {
    link.addEventListener("click", fecharMenu);
});




const API_URL = "http://localhost:3000";

// ========================================
// ELEMENTOS DA PÁGINA
// ========================================

const bookingForm = document.getElementById("bookingForm");

const nomeInput = document.getElementById("nome");
const bilheteInput = document.getElementById("bilhete");
const telefoneInput = document.getElementById("telefone");
const emailInput = document.getElementById("email");
const especialidadeInput = document.getElementById("especialidade");

const searchButton = document.getElementById("searchButton");

const message = document.getElementById("message");

const results = document.getElementById("results");
const resultsDescription = document.getElementById("resultsDescription");
const clinicList = document.getElementById("clinicList");


// ========================================
// MOSTRAR MENSAGEM
// ========================================

function mostrarMensagem(texto, tipo = "normal") {

    message.style.display = "block";
    message.textContent = texto;

    if (tipo === "erro") {
        message.style.background = "#fdecec";
        message.style.borderColor = "#efb5b5";
        message.style.color = "#9b1c1c";
    } else {
        message.style.background = "#e8f4ee";
        message.style.borderColor = "#c9e3d4";
        message.style.color = "#0d4a31";
    }
}


// ========================================
// ESCONDER MENSAGEM
// ========================================

function esconderMensagem() {
    message.style.display = "none";
}


// ========================================
// CRIAR PACIENTE
// ========================================

async function criarPaciente() {

    const paciente = {
        nome: nomeInput.value.trim(),
        bilhete: bilheteInput.value.trim(),
        telefone: telefoneInput.value.trim(),
        email: emailInput.value.trim()
    };

    const resposta = await fetch(`${API_URL}/api/pacientes`, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(paciente)
    });

    const dados = await resposta.json();

    if (!resposta.ok) {

        throw new Error(
            dados.erro || "Não foi possível criar o paciente."
        );
    }

    return dados;
}


// ========================================
// PROCURAR CLÍNICAS DISPONÍVEIS
// ========================================

// ========================================
// PROCURAR CLÍNICAS DISPONÍVEIS
// ========================================

async function procurarClinicas() {

    const especialidade =
        especialidadeInput.value;

    const url =
        `${API_URL}/api/disponibilidade?especialidade=${encodeURIComponent(especialidade)}`;

    const resposta = await fetch(url);

    const dados = await resposta.json();

    if (!resposta.ok) {

        throw new Error(
            dados.erro ||
            "Erro ao procurar clínicas."
        );

    }

    return dados;
}

// ========================================
// MOSTRAR CLÍNICAS
// ========================================

function mostrarClinicas(clinicas) {

    clinicList.innerHTML = "";

    results.style.display = "block";

    if (!clinicas.length) {

        resultsDescription.textContent =
            "Não encontramos clínicas disponíveis para esta especialidade.";

        clinicList.innerHTML = `
            <div class="clinic">
                <h3 class="clinic-name">
                    Nenhuma clínica encontrada
                </h3>

                <p class="clinic-address">
                    Neste momento não existem horários disponíveis
                    para esta especialidade.
                </p>
            </div>
        `;

        return;
    }


    resultsDescription.textContent =
        `Encontrámos ${clinicas.length} opção${clinicas.length > 1 ? "ões" : ""} disponível${clinicas.length > 1 ? "eis" : ""} para si.`;


    clinicas.forEach(clinica => {

        const card =
            document.createElement("article");

        card.className = "clinic";


        card.innerHTML = `

            <h3 class="clinic-name">
                ${escaparHTML(clinica.clinica)}
            </h3>

            <p class="clinic-address">
                📍 ${escaparHTML(clinica.endereco || "Endereço não informado")}
            </p>

            <div class="available">
                Disponível
            </div>

            <p class="doctor">
                <strong>Médico:</strong>
                ${escaparHTML(clinica.medico)}
            </p>

            <p class="doctor">
                <strong>Especialidade:</strong>
                ${escaparHTML(clinica.especialidade)}
            </p>

            <p class="schedule">
                <strong>Dia:</strong>
                ${escaparHTML(clinica.dia_semana)}
                <br>

                <strong>Horário:</strong>
                ${formatarHora(clinica.hora_inicio)}
                -
                ${formatarHora(clinica.hora_fim)}
            </p>

            <button
                type="button"
                class="clinic-button"
                data-clinica-id="${clinica.clinica_id}"
                data-medico-id="${clinica.medico_id}"
                data-horario-id="${clinica.horario_id}"
            >
                Agendar nesta clínica →
            </button>
        `;


        clinicList.appendChild(card);
    });


    // Adicionar eventos aos botões

    const buttons =
        document.querySelectorAll(".clinic-button");


    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const clinicaId =
                button.dataset.clinicaId;

            const medicoId =
                button.dataset.medicoId;

            const horarioId =
                button.dataset.horarioId;


            selecionarClinica(
                clinicaId,
                medicoId,
                horarioId
            );
        });

    });
}


// ========================================
// SELECIONAR CLÍNICA
// ========================================

function selecionarClinica(
    clinicaId,
    medicoId,
    horarioId
) {

    sessionStorage.setItem(
        "clinicaSelecionada",
        clinicaId
    );

    sessionStorage.setItem(
        "medicoSelecionado",
        medicoId
    );

    sessionStorage.setItem(
        "horarioSelecionado",
        horarioId
    );


    mostrarMensagem(
        "Clínica selecionada! Os seus dados foram guardados para continuar a marcação."
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    /*
       POR ENQUANTO NÃO CRIAMOS A MARCAÇÃO.

       Primeiro vamos confirmar que a API consegue
       encontrar as clínicas corretamente.

       Depois vamos criar:

       POST /api/marcacoes

       para gravar a consulta na tabela marcacoes.
    */
}


// ========================================
// FORMATAR HORA
// ========================================

function formatarHora(hora) {

    if (!hora) {
        return "";
    }

    return String(hora).substring(0, 5);
}


// ========================================
// SEGURANÇA DO HTML
// ========================================

function escaparHTML(valor) {

    if (valor === null || valor === undefined) {
        return "";
    }

    return String(valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// ========================================
// ENVIO DO FORMULÁRIO
// ========================================

bookingForm.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        esconderMensagem();

        results.style.display = "none";

        clinicList.innerHTML = "";


        // ====================================
        // VALIDAR CAMPOS
        // ====================================

        if (!nomeInput.value.trim()) {

            mostrarMensagem(
                "Digite o seu nome completo.",
                "erro"
            );

            nomeInput.focus();

            return;
        }


        if (!bilheteInput.value.trim()) {

            mostrarMensagem(
                "Digite o número do seu Bilhete de Identidade.",
                "erro"
            );

            bilheteInput.focus();

            return;
        }


        if (!telefoneInput.value.trim()) {

            mostrarMensagem(
                "Digite o seu número de telefone.",
                "erro"
            );

            telefoneInput.focus();

            return;
        }


        if (!especialidadeInput.value) {

            mostrarMensagem(
                "Selecione a especialidade da consulta.",
                "erro"
            );

            especialidadeInput.focus();

            return;
        }


        // ====================================
        // BOTÃO CARREGANDO
        // ====================================

        searchButton.disabled = true;

        searchButton.textContent =
            "A procurar clínicas...";


        try {

            // =================================
            // 1. CRIAR PACIENTE
            // =================================

            let paciente;

            try {

                paciente =
                    await criarPaciente();

            } catch (erro) {

                /*
                   Se o BI já existir, não vamos impedir
                   a pesquisa das clínicas.

                   Isso é útil quando o paciente já está
                   registado no sistema.
                */

                if (
                    erro.message.includes(
                        "já está registado"
                    )
                ) {

                    paciente = {
                        existente: true
                    };

                } else {

                    throw erro;
                }
            }


            // =================================
            // 2. PROCURAR CLÍNICAS
            // =================================

            const clinicas =
                await procurarClinicas();


            // =================================
            // 3. MOSTRAR RESULTADOS
            // =================================

            mostrarClinicas(clinicas);


            // =================================
            // 4. MENSAGEM
            // =================================

            if (clinicas.length > 0) {

                mostrarMensagem(
                    "Encontrámos clínicas disponíveis para a sua consulta."
                );

            } else {

                mostrarMensagem(
                    "Não encontramos disponibilidade neste momento."
                );
            }


        } catch (erro) {

            console.error(
                "Erro:",
                erro
            );


            mostrarMensagem(
                "Não foi possível contactar o servidor. Verifique se a API Sawidi está ligada.",
                "erro"
            );

        } finally {

            searchButton.disabled = false;

            searchButton.textContent =
                "Encontrar clínicas disponíveis →";
        }

    }
);

console.log(">>> ESTE SERVER.JS ESTÁ SENDO EXECUTADO <<<");
