import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-TEA6XQ6H.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// src/app/services/cadastro.service.ts
var _CadastroService = class _CadastroService {
  constructor() {
    this._listaCadastros = signal([], ...ngDevMode ? [{ debugName: "_listaCadastros" }] : []);
    this.listaCadastros = this._listaCadastros.asReadonly();
  }
  /**
   * `adicionar(entidade: Cadastro): void` — o que cada parte faz:
   *
   * - **`update((lista) => [{ ...entidade }, ...lista])`** — cria uma nova cópia da lista,
   *   adicionando o novo objeto no início (mais recente primeiro).
   *   O Angular detecta a alteração e atualiza a view automaticamente.
   */
  adicionar(entidade) {
    this._listaCadastros.update((lista) => [__spreadValues({}, entidade), ...lista]);
  }
  /** Remove o item pela posição na lista (índice do `*ngFor`). */
  excluir(index) {
    this._listaCadastros.update((lista) => {
      const proxima = [...lista];
      proxima.splice(index, 1);
      return proxima;
    });
  }
};
_CadastroService.\u0275fac = function CadastroService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CadastroService)();
};
_CadastroService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CadastroService, factory: _CadastroService.\u0275fac, providedIn: "root" });
var CadastroService = _CadastroService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastroService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  CadastroService
};
//# sourceMappingURL=chunk-CUJOBQLT.js.map
