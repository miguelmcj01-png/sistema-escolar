// ===================== ESPERAR CARREGAR =====================

document.addEventListener("DOMContentLoaded", () => {

    // ===================== TELAS =====================

    const login =
    document.getElementById("login");

    const painel =
    document.getElementById("painel");

    const cadastroTela =
    document.getElementById("cadastroTela");

    // ===================== BOTÕES =====================

    const entrar =
    document.getElementById("entrar");

    const abrirCadastro =
    document.getElementById("abrirCadastro");

    const voltarLogin =
    document.getElementById("voltarLogin");

    const cadastrar =
    document.getElementById("cadastrar");

    const sair =
    document.getElementById("sair");

    const tema =
    document.getElementById("tema");

    const agendar =
    document.getElementById("agendar");

    const limparReservas =
    document.getElementById("limparReservas");

    // ===================== INPUTS =====================

    const professorInput =
    document.getElementById("professor");

    const turmaInput =
    document.getElementById("turma");

    const materiaInput =
    document.getElementById("materia");

    const outraMateriaInput =
    document.getElementById("outraMateria");

    const aparelhoInput =
    document.getElementById("aparelho");

    const diaInput =
    document.getElementById("dia");

    const dataInput =
    document.getElementById("data");

    const quantidadeInput =
    document.getElementById("quantidade");

    const grupoQuantidade =
    document.getElementById("grupoQuantidade");

    // ===================== USUÁRIOS =====================

    let usuarios = JSON.parse(

        localStorage.getItem("usuarios")

    ) || [

        {
            usuario:"admin",
            senha:"123",
            tipo:"Administrador"
        }

    ];

    // ===================== RESERVAS =====================

    let reservas = JSON.parse(

        localStorage.getItem("reservas")

    ) || [];

    // ===================== LOGIN =====================

    entrar.addEventListener("click", () => {

        const usuario =
        document.getElementById("usuario").value;

        const senha =
        document.getElementById("senha").value;

        const tipo =
        document.getElementById("tipoAcesso").value;

        const encontrado =
        usuarios.find(u =>

            u.usuario === usuario &&
            u.senha === senha &&
            u.tipo === tipo

        );

        if(encontrado){

            login.style.display = "none";

            painel.style.display = "block";

            document.getElementById(
            "cargoUsuario"
            ).innerHTML = tipo;

            renderizarReservas();

            atualizarEstoque();

        }else{

            alert("Usuário ou senha incorretos.");

        }

    });

    // ===================== ABRIR CADASTRO =====================

    abrirCadastro.addEventListener("click", () => {

        login.style.display = "none";

        cadastroTela.style.display = "flex";

    });

    // ===================== VOLTAR LOGIN =====================

    voltarLogin.addEventListener("click", () => {

        cadastroTela.style.display = "none";

        login.style.display = "flex";

    });

    // ===================== CADASTRAR =====================

    cadastrar.addEventListener("click", () => {

        const novoUsuario =
        document.getElementById("novoUsuario").value;

        const novaSenha =
        document.getElementById("novaSenha").value;

        const novoTipo =
        document.getElementById("novoTipo").value;

        if(!novoUsuario || !novaSenha){

            alert("Preencha todos os campos.");

            return;

        }

        const existe =
        usuarios.find(u =>

            u.usuario === novoUsuario

        );

        if(existe){

            alert("Usuário já existe.");

            return;

        }

        usuarios.push({

            usuario:novoUsuario,
            senha:novaSenha,
            tipo:novoTipo

        });

        localStorage.setItem(

            "usuarios",

            JSON.stringify(usuarios)

        );

        alert("Conta criada com sucesso.");

        cadastroTela.style.display = "none";

        login.style.display = "flex";

    });

    // ===================== SAIR =====================

    sair.addEventListener("click", () => {

        painel.style.display = "none";

        login.style.display = "flex";

    });

    // ===================== DARK MODE =====================

    tema.addEventListener("click", () => {

        document.body.classList.toggle("dark");

    });

    // ===================== OUTRA MATÉRIA =====================

    materiaInput.addEventListener("change", () => {

        if(materiaInput.value === "Outra"){

            outraMateriaInput.style.display = "block";

        }else{

            outraMateriaInput.style.display = "none";

        }

    });

    // ===================== SALA DE INFORMÁTICA =====================

    aparelhoInput.addEventListener("change", () => {

        if(aparelhoInput.value === "Sala de Informática"){

            grupoQuantidade.style.display = "none";

            quantidadeInput.value = 1;

        }else{

            grupoQuantidade.style.display = "flex";

            quantidadeInput.value = "";

        }

    });

    // ===================== AGENDAR =====================

    agendar.addEventListener("click", () => {

        const professor =
        professorInput.value;

        const turma =
        turmaInput.value;

        let materia =
        materiaInput.value;

        if(materia === "Outra"){

            materia =
            outraMateriaInput.value;

        }

        const aparelho =
        aparelhoInput.value;

        const dia =
        diaInput.value;

        const data =
        dataInput.value;

        let quantidade =
        Number(quantidadeInput.value);

        // ===================== HORÁRIOS =====================

        const horariosSelecionados =

        [...document.querySelectorAll(".hora:checked")]

        .map(h => h.value);

        // ===================== VALIDAÇÃO =====================

        if(

            !professor ||
            turma === "Escolha a turma" ||
            aparelho === "Escolha o aparelho" ||
            dia === "Escolha o dia" ||
            !data ||
            horariosSelecionados.length === 0

        ){

            alert("Preencha todos os campos.");

            return;

        }

        // ===================== ESTOQUE =====================

        const estoque = {

            "Notebook Positivo":40,
            "Chromebook":30,
            "Notebook Técnico":35,
            "Tablets":12,
            "Sala de Informática":1

        };

        // ===================== SALA =====================

        if(aparelho === "Sala de Informática"){

            quantidade = 1;

        }

        // ===================== VERIFICAR DISPONIBILIDADE =====================

        for(let horario of horariosSelecionados){

            let reservado = 0;

            reservas.forEach(r => {

                if(

                    r.data === data &&
                    r.horario === horario &&
                    r.aparelho === aparelho

                ){

                    reservado += Number(r.quantidade);

                }

            });

            if(

                reservado + quantidade >
                estoque[aparelho]

            ){

                alert(

                    `❌ ${aparelho} indisponível às ${horario}`

                );

                return;

            }

        }

        // ===================== PRIORIDADE =====================

        const prioridade =

        materia === "Inglês" ||
        materia === "Redação e Leitura";

        // ===================== SALVAR =====================

        horariosSelecionados.forEach(horario => {

            reservas.push({

                professor,
                turma,
                materia,
                aparelho,
                dia,
                data,
                quantidade,
                horario,
                prioridade,
                criadoEm:new Date().getTime()

            });

        });

        localStorage.setItem(

            "reservas",

            JSON.stringify(reservas)

        );

        alert("✅ Agendamento realizado.");

        limparFormulario();

        renderizarReservas();

        atualizarEstoque();

    });

    // ===================== RENDERIZAR =====================

    function renderizarReservas(){

        const agendamentos =
        document.getElementById("agendamentos");

        agendamentos.innerHTML = "";

        const grupos = {};

        reservas.forEach(r => {

            const chave =

            r.professor +
            r.data +
            r.aparelho;

            if(!grupos[chave]){

                grupos[chave] = {

                    professor:r.professor,
                    turma:r.turma,
                    materia:r.materia,
                    aparelho:r.aparelho,
                    dia:r.dia,
                    data:r.data,
                    quantidade:r.quantidade,
                    prioridade:r.prioridade,
                    horarios:[]

                };

            }

            grupos[chave]
            .horarios
            .push(r.horario);

        });

        Object.values(grupos)
        .reverse()
        .forEach(g => {

            agendamentos.innerHTML += `

            <div class="item">

                <strong>Professor:</strong>
                ${g.professor}<br>

                <strong>Turma:</strong>
                ${g.turma}<br>

                <strong>Matéria:</strong>
                ${g.materia}<br>

                <strong>Aparelho:</strong>
                ${g.aparelho}<br>

                <strong>Dia:</strong>
                ${g.dia}<br>

                <strong>Data:</strong>
                ${g.data}<br>

                <strong>Quantidade:</strong>
                ${g.quantidade}<br><br>

                <strong>Horários:</strong><br>

                ${g.horarios.join("<br>")}

                <br><br>

                ${
                    g.prioridade
                    ?
                    `<span class="prioridade">
                    🥇 Prioridade
                    </span>`
                    :
                    ""
                }

            </div>

            `;

        });

    }

    // ===================== ESTOQUE =====================

    function atualizarEstoque(){

        const estoqueTotal = {

            "Notebook Positivo":40,
            "Chromebook":30,
            "Notebook Técnico":35,
            "Tablets":12,
            "Sala de Informática":1

        };

        let reservadoPositivo = 0;
        let reservadoChromebook = 0;
        let reservadoTecnico = 0;
        let reservadoTablet = 0;
        let reservadoSala = 0;

        reservas.forEach(r => {

            if(r.aparelho === "Notebook Positivo"){

                reservadoPositivo +=
                Number(r.quantidade);

            }

            if(r.aparelho === "Chromebook"){

                reservadoChromebook +=
                Number(r.quantidade);

            }

            if(r.aparelho === "Notebook Técnico"){

                reservadoTecnico +=
                Number(r.quantidade);

            }

            if(r.aparelho === "Tablets"){

                reservadoTablet +=
                Number(r.quantidade);

            }

            if(r.aparelho === "Sala de Informática"){

                reservadoSala +=
                Number(r.quantidade);

            }

        });

        const disponivelPositivo =
        estoqueTotal["Notebook Positivo"] - reservadoPositivo;

        const disponivelChromebook =
        estoqueTotal["Chromebook"] - reservadoChromebook;

        const disponivelTecnico =
        estoqueTotal["Notebook Técnico"] - reservadoTecnico;

        const disponivelTablet =
        estoqueTotal["Tablets"] - reservadoTablet;

        const disponivelSala =
        estoqueTotal["Sala de Informática"] - reservadoSala;

        document.getElementById("positivo")
        .innerHTML =

        disponivelPositivo <= 0
        ?
        "❌ Indisponível"
        :
        `${disponivelPositivo} disponíveis`;

        document.getElementById("chromebook")
        .innerHTML =

        disponivelChromebook <= 0
        ?
        "❌ Indisponível"
        :
        `${disponivelChromebook} disponíveis`;

        document.getElementById("tecnico")
        .innerHTML =

        disponivelTecnico <= 0
        ?
        "❌ Indisponível"
        :
        `${disponivelTecnico} disponíveis`;

        document.getElementById("tablet")
        .innerHTML =

        disponivelTablet <= 0
        ?
        "❌ Indisponível"
        :
        `${disponivelTablet} disponíveis`;

        document.getElementById("sala")
        .innerHTML =

        disponivelSala <= 0
        ?
        "❌ Indisponível"
        :
        `${disponivelSala} disponível`;

    }

    // ===================== LIMPAR FORMULÁRIO =====================

    function limparFormulario(){

        professorInput.value = "";

        turmaInput.selectedIndex = 0;

        materiaInput.selectedIndex = 0;

        outraMateriaInput.value = "";

        outraMateriaInput.style.display = "none";

        aparelhoInput.selectedIndex = 0;

        diaInput.selectedIndex = 0;

        dataInput.value = "";

        quantidadeInput.value = "";

        grupoQuantidade.style.display = "flex";

        document.querySelectorAll(".hora")
        .forEach(h => h.checked = false);

    }

    // ===================== LIMPAR RESERVAS =====================

    limparReservas.addEventListener("click", () => {

        const confirmar =
        confirm("Deseja apagar todas reservas?");

        if(confirmar){

            reservas = [];

            localStorage.removeItem("reservas");

            renderizarReservas();

            atualizarEstoque();

        }

    });

    // ===================== PESQUISA =====================

    const pesquisa =
    document.getElementById("pesquisa");

    pesquisa.addEventListener("input", () => {

        const valor =
        pesquisa.value.toLowerCase();

        const itens =
        document.querySelectorAll(".item");

        itens.forEach(item => {

            if(

                item.innerText
                .toLowerCase()
                .includes(valor)

            ){

                item.style.display = "block";

            }else{

                item.style.display = "none";

            }

        });

    });

    // ===================== INICIAR =====================

    renderizarReservas();

    atualizarEstoque();

});