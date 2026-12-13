// Copyright (c) 2026 Felipe Dev. Todos os direitos reservados.
// Distribuído sob a licença MIT. (Exemplo de Comentário Legal útil - Pág. 55)

// -----------------------------------------------------------------------------
// Aprendizado das páginas 53 a 55:
// 1. Não comente código ruim, reescreva-o: O comentário não salva lógica confusa.
// 2. Comentários envelhecem e mentem: O código muda, o texto fica desatualizado.
// 3. Explique-se no código: Troque comentários explicativos por funções ou
//    variáveis com nomes que revelam a intenção.
// -----------------------------------------------------------------------------

// ❌ Ruim: lógica obscura que depende de um comentários para ser entendida
function verificarFuncionarioRuim(funcionario){
    //verificar se o funcionário tem direito a todos os benefícios
    if((funcionario.flags & FLAG_HORISTA) && funcionario.idade > 65){
        return true;
    }
    return false;
}

// ✨ Limpo: O próprio nome da função substitui a necessidade do comentário
function temDireitoABeneficiosCompletos(funcionarios){
    const ehHorista = Boolean(funcionarios.flags & FLAG_HORISTA);
    const atingiuIdadeMinima = funcionarios.idade > 65;
    return ehHorista && atingiuIdadeMinima
}

const FLAG_HORISTA = 0x1
// testando o codigo
const joao ={nome: "João", flags: FLAG_HORISTA, idade:68};
const maria ={nome: "Maria", flags: FLAG_HORISTA, idade: 40};

if(temDireitoABeneficiosCompletos(joao)){
    console.log(`${joao.nome} tem direito a todos os benefícios.`);   
}

if(!temDireitoABeneficiosCompletos(maria)){
    console.log(`${maria.nome} ainda não cumpre os requisitos para benefícios completos.`);
}