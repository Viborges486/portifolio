import {
  CadastroService
} from "./chunk-CUJOBQLT.js";
import {
  CommonModule,
  Component,
  FormsModule,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonTitle,
  IonToolbar,
  NgControlStatus,
  NgModel,
  RouterLink,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-TEA6XQ6H.js";
import "./chunk-6N3PHHCR.js";
import "./chunk-ZANXXOCD.js";
import "./chunk-H4VVC3ZL.js";
import "./chunk-6DO6SUII.js";
import "./chunk-LOUP2D3R.js";
import "./chunk-ZLPNFRTE.js";
import "./chunk-6GY55RSK.js";
import "./chunk-7D2IXJO2.js";
import "./chunk-FZZSIR43.js";
import "./chunk-X4NBNE3H.js";
import "./chunk-LE25MNGD.js";
import "./chunk-6F64OIHP.js";
import "./chunk-YAS4LRVC.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// src/app/cadastro/cadastro.page.ts
var _CadastroPage = class _CadastroPage {
  /** `readonly` + público: o HTML precisa ler `cadastroService` (ex.: contador na lista). */
  constructor(cadastroService) {
    this.cadastroService = cadastroService;
    this.entidade = {
      nome: "",
      tipo: "",
      endereco: ""
    };
  }
  /**
   * Valida campos, envia cópia dos dados ao serviço (lista compartilhada) e limpa o form.
   */
  cadastrar() {
    const { nome, tipo, endereco } = this.entidade;
    if (!nome.trim() || !tipo.trim() || !endereco.trim()) {
      alert("Preencha todos os campos!");
      return;
    }
    this.cadastroService.adicionar(__spreadValues({}, this.entidade));
    this.limparFormulario();
  }
  limparFormulario() {
    this.entidade = {
      nome: "",
      tipo: "",
      endereco: ""
    };
  }
};
_CadastroPage.\u0275fac = function CadastroPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CadastroPage)(\u0275\u0275directiveInject(CadastroService));
};
_CadastroPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadastroPage, selectors: [["app-cadastro"]], decls: 30, vars: 4, consts: [["color", "secondary"], ["slot", "start"], ["defaultHref", "/menu"], [1, "ion-padding"], ["position", "stacked"], ["placeholder", "Nome completo", 3, "ngModelChange", "ngModel"], ["placeholder", "F - Fornecedor ou C - Cliente", 3, "ngModelChange", "ngModel"], ["placeholder", "Endere\xE7o completo", 3, "ngModelChange", "ngModel"], ["expand", "block", 1, "ion-margin-top", 3, "click"], ["expand", "block", "fill", "outline", "color", "medium", 3, "click"], ["expand", "block", "fill", "outline", "color", "secondary", "routerLink", "/lista-cadastros", 1, "ion-margin-top"]], template: function CadastroPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-back-button", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Cadastro Clientes/Fornecedores");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 3)(7, "ion-card")(8, "ion-card-header")(9, "ion-card-title");
    \u0275\u0275text(10, "Novo Cadastro");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "ion-card-content")(12, "ion-item")(13, "ion-label", 4);
    \u0275\u0275text(14, "Nome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "ion-input", 5);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_ion_input_ngModelChange_15_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.entidade.nome, $event) || (ctx.entidade.nome = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "ion-item")(17, "ion-label", 4);
    \u0275\u0275text(18, "Tipo (F ou C)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "ion-input", 6);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_ion_input_ngModelChange_19_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.entidade.tipo, $event) || (ctx.entidade.tipo = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "ion-item")(21, "ion-label", 4);
    \u0275\u0275text(22, "Endere\xE7o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ion-input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_ion_input_ngModelChange_23_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.entidade.endereco, $event) || (ctx.entidade.endereco = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "ion-button", 8);
    \u0275\u0275listener("click", function CadastroPage_Template_ion_button_click_24_listener() {
      return ctx.cadastrar();
    });
    \u0275\u0275text(25, " Salvar Cadastro ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "ion-button", 9);
    \u0275\u0275listener("click", function CadastroPage_Template_ion_button_click_26_listener() {
      return ctx.limparFormulario();
    });
    \u0275\u0275text(27, " Limpar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "ion-button", 10);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(15);
    \u0275\u0275twoWayProperty("ngModel", ctx.entidade.nome);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.entidade.tipo);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.entidade.endereco);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" Ver lista (", ctx.cadastroService.listaCadastros().length, ") ");
  }
}, dependencies: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBackButton, IonButtons, CommonModule, FormsModule, NgControlStatus, NgModel, RouterLink], encapsulation: 2 });
var CadastroPage = _CadastroPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastroPage, [{
    type: Component,
    args: [{ selector: "app-cadastro", standalone: true, imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBackButton, IonButtons, CommonModule, FormsModule, RouterLink], template: '<!-- Cabe\xE7alho: volta ao menu principal -->\r\n\r\n<ion-header>\r\n  <ion-toolbar color="secondary">\r\n    <ion-buttons slot="start">\r\n      <ion-back-button defaultHref="/menu"></ion-back-button>\r\n    </ion-buttons>\r\n    <ion-title>Cadastro Clientes/Fornecedores</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n  <!-- Formul\xE1rio: dados v\xE3o para `entidade` e de l\xE1 para o servi\xE7o ao salvar -->\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Novo Cadastro</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-card-content>\r\n      <ion-item>\r\n        <ion-label position="stacked">Nome</ion-label>\r\n        <ion-input [(ngModel)]="entidade.nome" placeholder="Nome completo"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Tipo (F ou C)</ion-label>\r\n        <ion-input [(ngModel)]="entidade.tipo" placeholder="F - Fornecedor ou C - Cliente"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Endere\xE7o</ion-label>\r\n        <ion-input [(ngModel)]="entidade.endereco" placeholder="Endere\xE7o completo"></ion-input>\r\n      </ion-item>\r\n\r\n      <!-- Chama `cadastrar()` no .ts: valida\xE7\xE3o + `cadastroService.adicionar()` -->\r\n      <ion-button expand="block" class="ion-margin-top" (click)="cadastrar()">\r\n        Salvar Cadastro\r\n      </ion-button>\r\n\r\n      <ion-button expand="block" fill="outline" color="medium" (click)="limparFormulario()">\r\n        Limpar\r\n      </ion-button>\r\n\r\n      <!-- Navega para a rota da lista; o n\xFAmero usa o signal do servi\xE7o: listaCadastros() -->\r\n      <ion-button expand="block" fill="outline" color="secondary" class="ion-margin-top" routerLink="/lista-cadastros">\r\n        Ver lista ({{ cadastroService.listaCadastros().length }})\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n</ion-content>\r\n\r\n' }]
  }], () => [{ type: CadastroService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadastroPage, { className: "CadastroPage", filePath: "src/app/cadastro/cadastro.page.ts", lineNumber: 23 });
})();
export {
  CadastroPage
};
//# sourceMappingURL=cadastro.page-23Q55IQY.js.map
