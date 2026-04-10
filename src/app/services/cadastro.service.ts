/**
 * Serviço de cadastro (clientes/fornecedores).
 *
 * Por que existe: a lista precisa ser vista na tela de cadastro E na tela "lista-cadastros".
 * Dados guardados só no componente de uma página não são visíveis em outra rota.
 * Com `providedIn: 'root'` o Angular cria UMA instância do serviço para todo o app —
 * cadastro e lista compartilham o mesmo estado.
 *
 * Por que `signal`: com Ionic (`ion-router-outlet`), a tela da lista pode ser reutilizada;
 * atualizar um array com `unshift` às vezes não redesenha a view. O `signal` avisa o Angular
 * quando a lista muda, mantendo a UI sincronizada.
 */
import { Injectable, Signal, signal } from '@angular/core';

/** Formato de um registro salvo na lista em memória (não persiste após fechar o app). */
export interface Cadastro {
  nome: string;
  tipo: string;
  endereco: string;
}

@Injectable({
  providedIn: 'root',
})
export class CadastroService {
  /**
   * `private readonly _listaCadastros = signal<Cadastro[]>([])` — o que cada parte faz:
   *
   * - **`signal(...)`** — cria um valor reativo do Angular. Quando o valor muda (via `update`),
   *   o Angular sabe quem está “escutando” (ex.: template com `listaCadastros()`) e pode
   *   atualizar a tela. É como uma variável que avisa: “mudei, redesenhe se precisar”.
   */
  private readonly _listaCadastros = signal<Cadastro[]>([]);
  /**
   * Versão só de leitura exposta ao restante do app.
   * Nos templates Angular: sempre chame como função → `cadastroService.listaCadastros()`
   */
  readonly listaCadastros: Signal<Cadastro[]> = this._listaCadastros.asReadonly();

  /**
   * `adicionar(entidade: Cadastro): void` — o que cada parte faz:
   *
   * - **`update((lista) => [{ ...entidade }, ...lista])`** — cria uma nova cópia da lista,
   *   adicionando o novo objeto no início (mais recente primeiro).
   *   O Angular detecta a alteração e atualiza a view automaticamente.
   */
  adicionar(entidade: Cadastro): void {
    this._listaCadastros.update((lista) => [{ ...entidade }, ...lista]);
  }

  /** Remove o item pela posição na lista (índice do `*ngFor`). */
  excluir(index: number): void {
    this._listaCadastros.update((lista) => {
      const proxima = [...lista];
      proxima.splice(index, 1);
      return proxima;
    });
  }
}
