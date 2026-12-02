//======================================
// ONLY SHINE CHATBOT
//======================================

const chatButton = document.getElementById("chatButton");
const chatContainer = document.getElementById("chatContainer");
const closeChat = document.getElementById("closeChat");
const sendButton = document.getElementById("sendButton");
const userInput = document.getElementById("userInput");
const chatBody = document.getElementById("chatBody");

//======================================
// ABRIR CHAT
//======================================

chatButton.addEventListener("click", () => {

    chatContainer.classList.add("active");

});

//======================================
// FECHAR CHAT
//======================================

closeChat.addEventListener("click", () => {

    chatContainer.classList.remove("active");

});

//======================================
// ENVIAR MENSAGEM
//======================================

sendButton.addEventListener("click", enviarMensagem);

userInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        enviarMensagem();

    }

});

//======================================
// FUNÇÃO ENVIAR
//======================================

function enviarMensagem(){

    const texto = userInput.value.trim();

    if(texto==="") return;

    adicionarMensagem(texto,"user");

    responderBot(texto.toLowerCase());

    userInput.value="";

}

//======================================
// ADICIONAR MENSAGEM
//======================================

function adicionarMensagem(texto,tipo){

    const box=document.createElement("div");

    box.className=tipo==="user"
        ?"user-message"
        :"bot-message";

    const mensagem=document.createElement("div");

    mensagem.className="message";

    mensagem.innerHTML=texto;

    box.appendChild(mensagem);

    chatBody.appendChild(box);

    chatBody.scrollTop=chatBody.scrollHeight;

}

//======================================
// RESPOSTAS
//======================================

function responderBot(texto){

    let resposta="";

    //----------------------------------

    if(texto.includes("olá") ||
       texto.includes("ola") ||
       texto.includes("bom dia") ||
       texto.includes("boa tarde") ||
       texto.includes("boa noite")){

        resposta="Olá 👋<br><br>Bem-vindo à <b>Sawidi</b>.<br><br>Como posso ajudá-lo hoje?";

    }

    //----------------------------------

    else if(texto.includes("Ver consultas disponivel")){

        resposta="Para ter acesso as consultas disponíveis voce deve fazer o cadastramento na plataforma, se já estas cadastrado deverá fazer o login e procurar a consulta que pretendes fazer..";

    }

    //----------------------------------

    else if(texto.includes("entrega")){

        resposta="🚚 Fazemos entregas em Luanda. O valor da entrega será informado conforme a localização.";

    }

    //----------------------------------

    else if(texto.includes("pagamento")){

        resposta="💳 O pagamento é efectuado no acto da entrega do produto.";

    }

    //----------------------------------

    else if(texto.includes("tamanho")){

        resposta="📏 Trabalhamos com os tamanhos P, M, G e GG.";

    }

    //----------------------------------

    else if(texto.includes("preço") ||
            texto.includes("preco")){

        resposta="Os preços variam conforme o produto. Pode consultar os preços na nossa loja.";

    }

    //----------------------------------

    else if(texto.includes("whatsapp")){

        window.open("https://wa.me/244900000000","_blank");

        resposta="A abrir o WhatsApp...";

    }

    //----------------------------------

    else{

        resposta="🤖 Desculpe, ainda estou em desenvolvimento.<br><br>Se desejar, fale connosco pelo WhatsApp.";

    }

    setTimeout(()=>{

        adicionarMensagem(resposta,"bot");

    },600);

}

//======================================
// BOTÕES RÁPIDOS
//======================================

document.querySelectorAll(".option-btn").forEach(botao=>{

    botao.addEventListener("click",()=>{

        const texto=botao.innerText;

        adicionarMensagem(texto,"user");

        //--------------------------------

        if(texto.includes("Produtos")){

            adicionarMensagem(
            "🛍️ Veja todos os produtos disponíveis na nossa loja.",
            "bot");

        }

        //--------------------------------

        else if(texto.includes("Entregas")){

            adicionarMensagem(
            "🚚 Fazemos entregas em toda Luanda.",
            "bot");

        }

        //--------------------------------

        else if(texto.includes("Pagamento")){

            adicionarMensagem(
            "💳 O pagamento é feito no acto da entrega.",
            "bot");

        }

        //--------------------------------

        else if(texto.includes("Tamanhos")){

            adicionarMensagem(
            "📏 Temos tamanhos P, M, G e GG.",
            "bot");

        }

        //--------------------------------

        else{

            window.open("https://wa.me/244900000000","_blank");

        }

    });

});