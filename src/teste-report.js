export const validarResultadosDosTestes = (listaDeResultadosDosTestes) => {
    if (listaDeResultadosDosTestes.length === 0) {
        return {totalSucesso: 0, totalFalhas: 0, passRate: 0, status: "Houve um erro na geração da lista"};
    }

    let totalSucesso = calcularSucesso(listaDeResultadosDosTestes);
    let totalFalhas = calcularFalhas(listaDeResultadosDosTestes, totalSucesso);
    let passRate = calcularPassRate(listaDeResultadosDosTestes, totalSucesso);
    let status = obterStatus(passRate);

    return {totalSucesso, totalFalhas, passRate, status};
};

//SOLID - Single Responsibility Principle (Princípio da Responsabilidade Única)
//Cada função tem uma única responsabilidade, o que torna o código mais modular e fácil de manter. 
//Se precisar alterar a lógica de cálculo do sucesso, falhas ou status, você pode fazer isso 
//em uma função específica sem afetar as outras partes do código.

    //total de sucesso
    const calcularSucesso = (listaDeResultadosDosTestes)  => {
        let totalSucesso = 0;
        for (let i = 0; i < listaDeResultadosDosTestes.length; i++) {
        if (listaDeResultadosDosTestes[i] === 'pass') {
            totalSucesso++;
            }
        }
        return totalSucesso;
    }

    //total de falhas
    const calcularFalhas = (listaDeResultadosDosTestes, totalSucesso) => {
        return listaDeResultadosDosTestes.length - totalSucesso
    };

    //pass rate
    const calcularPassRate = (listaDeResultadosDosTestes, totalSucesso) => {
        return (totalSucesso / listaDeResultadosDosTestes.length) * 100;
    };

    //status
    const obterStatus = (passRate) => {
    let status = '';
    //0 até 50% = Bah! Senta aqui jovem!
    //51% até 89% = Perigo!
    //90% até 99% = Aceitável
    //100% = Rebeca Approved

    if (passRate <= 50) {
        status = "Bah! Senta aqui jovem!";
    }else if (passRate <= 89) {
        status = "Perigo!";
    }else if (passRate <= 99) {
        status = "Aceitável";
    }else {
        status = "Rebeca Approved";
    }
    return status;
};

