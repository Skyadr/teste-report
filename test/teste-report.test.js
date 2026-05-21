import assert from 'node:assert';
import { validarResultadosDosTestes } from '../src/teste-report.js';

describe('Validação dos resultados de Teste', () => {
    describe('Validações negativas', () => {
        it('75% deve retornar o status de Perigo', () => {
        // Arrange (organiza)
            const resultadoDosTestes = ['pass', 'fail', 'pass', 'pass'];
            const resultadoEsperado = {totalSucesso: 3, totalFalhas: 1, passRate: 75, status: "Perigo!"};
        // Act (ação)
            const retorno = validarResultadosDosTestes(resultadoDosTestes);
        // Assert (Verificação)
            assert.deepEqual(resultadoEsperado, retorno);
        });
        it('0% deve retornar o status de Bah! Senta aqui jovem', () => {
        // Arrange (organiza)
            const resultadoDosTestes = ['fail', 'fail',];
            const resultadoEsperado = {totalSucesso: 0, totalFalhas: 2, passRate: 0, status: "Bah! Senta aqui jovem!"};
        // Act (ação)
            const retorno = validarResultadosDosTestes(resultadoDosTestes);
        // Assert (Verificação)
            assert.deepEqual(resultadoEsperado, retorno);
        });
        it('Lista vazia', () => {
        // Arrange (organiza)
            const resultadoDosTestes = [];
            const resultadoEsperado = {totalSucesso: 0, totalFalhas: 0, passRate: 0, status: "Houve um erro na geração da lista"};
        // Act (ação)
            const retorno = validarResultadosDosTestes(resultadoDosTestes);
        // Assert (Verificação)
            assert.deepEqual(resultadoEsperado, retorno);
        });
    });
    describe('Validações positivas', () => {
        it('90% deve retornar o status de Aceitável', () => {
        // Arrange (organiza)
            const resultadoDosTestes = ['pass', 'fail', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass'];
            const resultadoEsperado = {totalSucesso: 9, totalFalhas: 1, passRate: 90, status: "Aceitável"};
        // Act (ação)
            const retorno = validarResultadosDosTestes(resultadoDosTestes);
        // Assert (Verificação)
            assert.deepEqual(resultadoEsperado, retorno);
        });
        it('100% deve retornar o status de Rebeca Approved', () => {
        // Arrange (organiza)
            const resultadoDosTestes = ['pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass'];
            const resultadoEsperado = {totalSucesso: 10, totalFalhas: 0, passRate: 100, status: "Rebeca Approved"};
        // Act (ação)
            const retorno = validarResultadosDosTestes(resultadoDosTestes);
        // Assert (Verificação)
            assert.deepEqual(resultadoEsperado, retorno);
        });
    });
});