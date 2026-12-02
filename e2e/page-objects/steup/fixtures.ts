import { test as base } from "@playwright/test";
import PaginaLogin from "../PaginaLogin";
import PaginaPrincipal from "../PaginaPrincipal";
import PaginaCadastro from "../PaginaCadastro";
import PaginaPerfil from "../PaginaPerfil";

export const test = base.extend<{ 
  paginaLogin: PaginaLogin,
  paginaPrincipal: PaginaPrincipal,
  paginaCadastro: PaginaCadastro,
  paginaPerfil : PaginaPerfil
}>({
    paginaPrincipal: async ({page}, use) =>{
    const paginaPrincipal = new PaginaPrincipal(page);
    await use(paginaPrincipal);
  },
  paginaLogin: async ({ page }, use) => {
    const paginaLogin = new PaginaLogin(page);
    await use(paginaLogin);
  },
    paginaCadastro: async ({page}, use) =>{
    const paginaCadastro = new PaginaCadastro(page);
    await use(paginaCadastro);
  },
    paginaPerfil: async ({page}, use) =>{
    const paginaPerfil = new PaginaPerfil(page);
    await use(paginaPerfil);
  }
});
