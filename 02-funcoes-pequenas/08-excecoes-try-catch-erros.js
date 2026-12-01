// -----------------------------------------------------------------------------
// Aprendizado das páginas 46 e 47:
// 1. Exceções em vez de códigos de erro: Evita cadeias de 'if' aninhados e
//    deixa o fluxo principal mais legível.
// 2. Extrair try/catch: Separa o tratamento de erro da lógica principal em
//    funções dedicadas.
// 3. Tratamento de erro é uma coisa só: A função que faz try/catch não deve
//    misturar outras responsabilidades.
// 4. Evitar dependência magnética: Não centralizar tudo num único mapa/enum
//    rígido de códigos de erro que obrigue alterações em cadeia.
// -----------------------------------------------------------------------------

// ❌ Ruim: Retorna códigos de erro e mistura lógica com verificação de estado
function excluirPaginaComCodigo(pagina){
    if(!pagina){
        return -1; // codigo de erro mágico
    }
    if(!pagina.existe){
        return -2;
    }
    pagina.existe = false; // Sucesso
} 

//✨ Limpo: Exceção na regra de negocio + try/catch isolado na função de controle
function excluirDadosDaPagina(pagina){
    if (!pagina || !pagina.existe){
        throw new Error("Página inválida ou inexistente para exclução.");
    }
    pagina.existe = false;
    return pagina.titulo;
}

function registrarErro(erro){
    console.error(`[Erro]: ${erro.message}`);
}

function excluirPagina(pagina){
    try{
        const tituloRemovido = excluirDadosDaPagina(pagina);
        console.log(`Página "${tituloRemovido}" removida com sucesso.`);
    }catch (erro){
        registrarErro(erro);
    }
}

// Testando o código
const paginaValida = {titulo: "Sobre", existe:true};
const paginaInvalida = {titulo: "Contato", existe: false};

excluirPagina(paginaValida);
excluirPagina(paginaInvalida);