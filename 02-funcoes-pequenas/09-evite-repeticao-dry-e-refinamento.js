// -----------------------------------------------------------------------------
// Aprendizado das páginas 48 a 51 (Fechamento do Capítulo 3):
// 1. Evite Repetição (DRY - Don't Repeat Yourself): Extraia lógicas
//    duplicadas para funções próprias. Mudou a regra, muda num só lugar.
// 2. Programação Estruturada: Em funções pequenas, múltiplos 'return' são
//    aceitáveis e deixam o fluxo mais expressivo (early return).
// 3. Refinamento contínuo: Primeiro faz funcionar (rascunho), depois limpa,
//    divide e melhora os nomes.
// -----------------------------------------------------------------------------

// ❌ Ruim: Código repetido em vários lugares (se o imposto mudar, tem que alterar em 2 funções)
function calcularPrecoFinalProdutofisico(precoBase){
    if(precoBase <= 0) return 0;

    const texaImposto = 0.15;
    const valorComImposto = precoBase + precoBase * taxaImposto;
}

function calcularPrecoFinalProdutoDigital(precoBase) {
    if (precoBase <= 0) return 0;
    
    const taxaImposto = 0.15; // Logica duplicada!
    const valorComImposto = precoBase + precoBase * taxaImposto; // Lógica duplicada!

    return valorComImposto;
}

//✨ Limpo: lógica comun extraída (DRY) + funções pequenas que contam uma historia
function aplicarImposto(precoBase) {
    const TAXA_IMPOSTO = 0.15;
    return precoBase + precoBase * TAXA_IMPOSTO;
}

function calcularProdutoFisico(precoBase) {
    if(precoBase <= 0) return 0; // Early return (saída antecipada limpa)

    const FRETE_FIXO = 20;
    return aplicarImposto(precoBase) + FRETE_FIXO;
}

function calcularProdutoDigital(precoBase) {
    if(precoBase <= 0) return 0;

    return aplicarImposto(precoBase)
}

// Testando o código
console.log("Produto Físico (R$ 100):", calcularProdutoFisico(100));
console.log("Produto Digital (R$ 100):", calcularProdutoDigital(100));
console.log("Preço Inválido(R$ 0):", calcularProdutoFisico(0));