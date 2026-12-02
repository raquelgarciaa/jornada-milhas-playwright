import { Locator, Page, expect } from "@playwright/test";
import {Genero, Perfil} from 'e2e/operacoes/gerarPerfil';
import FormBaseCadastroEPerfil from "./FormBaseCadastroEPerfil";

export default class PaginaCadastro{
  private readonly page: Page;
  private readonly formBase: FormBaseCadastroEPerfil;
  private readonly botaoVisitarPaginaCadastro: Locator;
  private readonly  checkboxTermos: Locator;

  constructor(page: Page) {
    this.page = page;

    // composição para acessar form base cadastro e perfil
    this.formBase = new FormBaseCadastroEPerfil(page);

    this.botaoVisitarPaginaCadastro = page.getByTestId('header-botao-cadastre-se');
    this.checkboxTermos = page
    .getByTestId('form-base-checkbox-termos')
    .getByLabel('Li e aceito os termos e condições deste cadastro');
}


  async visitar() {
    await this.page.goto('/');
    await this.botaoVisitarPaginaCadastro.click();
    await expect(this.page).toHaveURL('/auth/cadastro');
  }

  async estaMostrandoMensagemDeErro(mensagem: string) {
    const elementoErro = this.page.getByText(mensagem);
    await expect(elementoErro).toBeVisible();
  }
  // prática aula 1

  async confirmarTermos() {
    await this.checkboxTermos.check();
  }

  async cadastrarUsuario(usuario:Perfil){
    await this.formBase.preencherForm(usuario);
    await this.confirmarTermos();
    await this.formBase.submeterForm();
  }
  async cadastroFeitoComSucesso() {
    await expect(this.page).toHaveURL('/auth/login');
  }
}
