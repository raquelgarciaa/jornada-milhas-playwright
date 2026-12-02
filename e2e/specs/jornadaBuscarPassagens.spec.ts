import PaginaPrincipal from "e2e/page-objects/PaginaPrincipal";
import {test} from "../page-objects/steup/fixtures";

test.describe('Buscar Passagens', () => {
  test('Deve buscar passagem de somente ida', async ({ paginaPrincipal }) => {

    await paginaPrincipal.visitar();
    await paginaPrincipal.definirSomenteIda();

    await paginaPrincipal.abrirModalPassageiros();
    await paginaPrincipal.definirPassageirosAdultos(3);
    await paginaPrincipal.definirPassageirosCriancas(1);
    await paginaPrincipal.definirPassageirosBebes(1);
    await paginaPrincipal.fecharModalPassageiros();

    await paginaPrincipal.definirOrigemEDestino('minas gerais', 'rio de janeiro');
    await paginaPrincipal.definirData(new Date());
    await paginaPrincipal.buscarPassagens();

    await paginaPrincipal.estaMostrandoPassagem('Somente ida', 'Minas Gerais', 'Rio de Janeiro');
  });

  test("Deve buscar passagem de somente ida, executiva", async ({ page, paginaPrincipal}) => {
    await page.route('*/**/passagem/search*', async(rota) => {
      const json = {
  "paginaAtual": "1",
  "ultimaPagina": 1,
  "total": 1,
  "precoMin": 20,
  "precoMax": 5000,
  "resultado": [
    {
      "id": 2,
      "tipo": "Executiva",
      "precoIda": 3000,
      "precoVolta": 2700,
      "taxaEmbarque": 3175,
      "conexoes": 2,
      "tempoVoo": 6,
      "origem": {
        "id": 11,
        "nome": "Paraíba",
        "sigla": "PB"
      },
      "destino": {
        "id": 19,
        "nome": "Roraima",
        "sigla": "RR"
      },
      "companhia": {
        "id": 4,
        "nome": "Latam"
      },
      "dataIda": new Date().toISOString(),
      "dataVolta": null,
      "orcamento": [
        {
          "descricao": "1 adulto, executiva",
          "preco": 2800,
          "taxaEmbarque": 175,
          "total": 3175
        }
      ],
      "total": 2975
    }
  ]}
  await rota.fulfill({json})
    });

    await paginaPrincipal.visitar();
    await paginaPrincipal.definirSomenteIda();

    await paginaPrincipal.abrirModalPassageiros();
    await paginaPrincipal.definirPassageExecutiva();
    await paginaPrincipal.fecharModalPassageiros();

    await paginaPrincipal.definirOrigemEDestino('paraiba', 'roraima');
    await paginaPrincipal.definirData(new Date());
    await paginaPrincipal.buscarPassagens();

    await paginaPrincipal.estaMostrandoPassagem('Somente ida', 'Paraíba', 'Roraima');
  })
});
