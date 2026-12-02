
/* ==========================================
   SAWIDI+
   SISTEMA DE DISPONIBILIDADE
   ========================================== */


/* =========================
   MENU MOBILE
   ========================= */

const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function openMenu() {
    if (sidebar) sidebar.classList.add("open");
    if (overlay) overlay.classList.add("show");

    document.body.style.overflow = "hidden";
}

function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");

    document.body.style.overflow = "";
}

if (menuToggle) {
    menuToggle.addEventListener("click", openMenu);
}

if (closeMenu) {
    closeMenu.addEventListener("click", closeSidebar);
}

if (overlay) {
    overlay.addEventListener("click", closeSidebar);
}


/* =========================
   API SAWIDI
   ========================= */

const API_URL = "http://localhost:3000";


/* =========================
   ELEMENTOS
   ========================= */

const especialidade =
    document.getElementById("especialidade");

const dataInput =
    document.getElementById("data");

const searchButton =
    document.getElementById("searchButton");

const resultsSection =
    document.getElementById("resultsSection");

const resultsList =
    document.getElementById("resultsList");

const resultCount =
    document.getElementById("resultCount");

const bookingModal =
    document.getElementById("bookingModal");

const modalClose =
    document.getElementById("modalClose");

const confirmButton =
    document.getElementById("confirmButton");

const summarySpecialty =
    document.getElementById("summarySpecialty");

const summaryClinic =
    document.getElementById("summaryClinic");

const summaryDate =
    document.getElementById("summaryDate");

const summaryTime =
    document.getElementById("summaryTime");


/* =========================
   DATA MÍNIMA
   ========================= */

const hoje = new Date();

const ano = hoje.getFullYear();

const mes = String(
    hoje.getMonth() + 1
).padStart(2, "0");

const dia = String(
    hoje.getDate()
).padStart(2, "0");

if (dataInput) {
    dataInput.min = `${ano}-${mes}-${dia}`;
}


/* =========================
   HORÁRIOS EM PORTUGUÊS
   ========================= */

function obterDiaSemana(data) {

    const dataObj = new Date(
        `${data}T00:00:00`
    );

    const dias = [
        "Domingo",
        "Segunda",
        "Terca",
        "Quarta",
        "Quinta",
        "Sexta",
        "Sabado"
    ];

    return dias[dataObj.getDay()];
}


/* =========================
   FORMATAR DATA
   ========================= */

function formatarData(data) {

    if (!data) {
        return "";
    }

    const partes = data.split("-");

    if (partes.length !== 3) {
        return data;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


/* =========================
   FORMATAR HORA
   ========================= */

function formatarHora(hora) {

    if (!hora) {
        return "";
    }

    return String(hora).substring(0, 5);
}


/* =========================
   PROCURAR DISPONIBILIDADE
   ========================= */

async function procurarDisponibilidade() {

    const especialidadeEscolhida =
        especialidade.value;

    const dataEscolhida =
        dataInput.value;


    const url =
        `${API_URL}/api/disponibilidade` +
        `?especialidade=${encodeURIComponent(
            especialidadeEscolhida
        )}` +
        `&data=${encodeURIComponent(
            dataEscolhida
        )}`;


    const resposta =
        await fetch(url);


    const dados =
        await resposta.json();


    if (!resposta.ok) {

        throw new Error(
            dados.erro ||
            "Erro ao procurar disponibilidade."
        );

    }


    return dados;
}


/* =========================
   PROCURAR DISPONIBILIDADE
   AO CLICAR
   ========================= */

if (searchButton) {

    searchButton.addEventListener(
        "click",
        async function () {

            const especialidadeEscolhida =
                especialidade.value;

            const dataEscolhida =
                dataInput.value;


            /* =========================
               VALIDAÇÃO
               ========================= */

            if (!especialidadeEscolhida) {

                alert(
                    "Selecione a especialidade da consulta."
                );

                especialidade.focus();

                return;
            }


            if (!dataEscolhida) {

                alert(
                    "Escolha a data em que pretende ser atendido."
                );

                dataInput.focus();

                return;
            }


            /* =========================
               BOTÃO
               ========================= */

            searchButton.disabled = true;

            searchButton.textContent =
                "A procurar disponibilidade...";


            try {

                /* =========================
                   CHAMAR API
                   ========================= */

                const dados =
                    await procurarDisponibilidade();


                /* =========================
                   MOSTRAR RESULTADOS
                   ========================= */

                mostrarResultados(dados);


            } catch (erro) {

                console.error(
                    "ERRO:",
                    erro
                );


                resultsList.innerHTML = `

                    <div class="empty">

                        <h3>
                            Não foi possível procurar.
                        </h3>

                        <p>
                            Verifique se a API Sawidi
                            está ligada e tente novamente.
                        </p>

                    </div>

                `;

                resultCount.textContent =
                    "Erro";


                resultsSection.classList.add(
                    "show"
                );


            } finally {

                searchButton.disabled = false;

                searchButton.textContent =
                    "Encontrar clínicas disponíveis →";

            }

        }
    );

}


/* =========================
   MOSTRAR RESULTADOS
   ========================= */

function mostrarResultados(dados) {

    resultsList.innerHTML = "";


    /*
       A API pode devolver:

       {
           resultados: [...]
       }

       ou diretamente:

       [...]
    */

    const disponiveis =
        Array.isArray(dados)
            ? dados
            : dados.resultados || [];


    /* =========================
       NENHUM RESULTADO
       ========================= */

    if (disponiveis.length === 0) {

        resultCount.textContent =
            "0 clínicas";


        resultsList.innerHTML = `

            <div class="empty">

                <h3>
                    Não encontramos disponibilidade.
                </h3>

                <p>
                    Não existem médicos com horários
                    disponíveis para esta especialidade
                    na data escolhida.
                </p>

            </div>

        `;


        resultsSection.classList.add(
            "show"
        );


        resultsSection.scrollIntoView({
            behavior: "smooth"
        });


        return;
    }


    /* =========================
       CONTADOR
       ========================= */

    const quantidade =
        disponiveis.length;


    resultCount.textContent =
        `${quantidade} clínica${quantidade > 1 ? "s" : ""} encontrada${quantidade > 1 ? "s" : ""}`;


    /* =========================
       CRIAR CARDS
       ========================= */

    disponiveis.forEach(
        function (clinica) {

            const card =
                document.createElement("article");


            card.className =
                "clinic-card";


            /*
               Cada resultado representa
               um médico + horário.
            */

            card.innerHTML = `

                <div class="clinic-info">

                    <h3>
                        ${escaparHTML(
                            clinica.clinica
                        )}
                    </h3>


                    <p class="clinic-address">

                        📍

                        ${escaparHTML(
                            clinica.endereco ||
                            "Endereço não informado"
                        )}

                    </p>


                    <span class="available">
                        Disponível
                    </span>


                    <p class="doctor">

                        <strong>Médico:</strong>

                        ${escaparHTML(
                            clinica.medico ||
                            "Não informado"
                        )}

                    </p>


                    <p class="doctor">

                        <strong>Especialidade:</strong>

                        ${escaparHTML(
                            clinica.especialidade ||
                            especialidade.value
                        )}

                    </p>


                    <p class="schedule">

                        <strong>Horário:</strong>

                        ${formatarHora(
                            clinica.hora_inicio
                        )}

                        -

                        ${formatarHora(
                            clinica.hora_fim
                        )}

                    </p>

                </div>


                <div class="times">

                    <button

                        type="button"

                        class="time-button"

                        data-clinic-id="${clinica.clinica_id}"

                        data-medico-id="${clinica.medico_id}"

                        data-horario-id="${clinica.horario_id}"

                        data-clinic="${escaparHTML(
                            clinica.clinica
                        )}"

                        data-time="${formatarHora(
                            clinica.hora_inicio
                        )}"

                    >

                        Escolher este horário →

                    </button>

                </div>

            `;


            resultsList.appendChild(card);

        }
    );


    /* =========================
       MOSTRAR SECÇÃO
       ========================= */

    resultsSection.classList.add(
        "show"
    );


    resultsSection.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
   SELECIONAR HORÁRIO
   ========================= */

resultsList.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                ".time-button"
            );


        if (!button) {
            return;
        }


        const clinic =
            button.dataset.clinic;


        const time =
            button.dataset.time;


        const specialty =
            especialidade.value;


        const date =
            dataInput.value;


        const clinicaId =
            button.dataset.clinicId;


        const medicoId =
            button.dataset.medicoId;


        const horarioId =
            button.dataset.horarioId;


        /* =========================
           GUARDAR SELEÇÃO
           ========================= */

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


        sessionStorage.setItem(
            "dataConsulta",
            date
        );


        sessionStorage.setItem(
            "horaConsulta",
            time
        );


        sessionStorage.setItem(
            "especialidadeSelecionada",
            specialty
        );


        /* =========================
           PREENCHER RESUMO
           ========================= */

        if (summarySpecialty) {

            summarySpecialty.textContent =
                specialty;

        }


        if (summaryClinic) {

            summaryClinic.textContent =
                clinic;

        }


        if (summaryDate) {

            summaryDate.textContent =
                formatarData(date);

        }


        if (summaryTime) {

            summaryTime.textContent =
                time;

        }


        /* =========================
           ABRIR MODAL
           ========================= */

        if (bookingModal) {

            bookingModal.classList.add(
                "show"
            );

            document.body.style.overflow =
                "hidden";

        }

    }
);


/* =========================
   FECHAR MODAL
   ========================= */

function fecharModal() {

    if (bookingModal) {

        bookingModal.classList.remove(
            "show"
        );

    }

    document.body.style.overflow = "";

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        fecharModal
    );

}


/* =========================
   FECHAR CLICANDO FORA
   ========================= */

if (bookingModal) {

    bookingModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                bookingModal
            ) {

                fecharModal();

            }

        }
    );

}


/* =========================
   CONFIRMAR MARCAÇÃO
   ========================= */

if (confirmButton) {

    confirmButton.addEventListener(
        "click",
        function () {

            alert(
                "Horário selecionado com sucesso! " +
                "Agora vamos continuar com os dados " +
                "do paciente."
            );


            fecharModal();

        }
    );

}


/* =========================
   ESC
   ========================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeSidebar();

            fecharModal();

        }

    }
);


/* =========================
   SEGURANÇA HTML
   ========================= */

function escaparHTML(valor) {

    if (
        valor === null ||
        valor === undefined
    ) {

        return "";

    }


    return String(valor)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


console.log(
    "Sawidi+ — sistema de disponibilidade conectado à API"
);

