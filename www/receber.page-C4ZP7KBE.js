import {
  CadastroService
} from "./chunk-CUJOBQLT.js";
import {
  CommonModule,
  Component,
  FormsModule,
  Injectable,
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
  IonList,
  IonSearchbar,
  IonTitle,
  IonToolbar,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  computed,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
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

// src/app/services/receber.service.ts
var _ReceberService = class _ReceberService {
  constructor() {
    this._contas = signal([], ...ngDevMode ? [{ debugName: "_contas" }] : []);
    this.contasReceber = this._contas.asReadonly();
  }
  adicionar(conta) {
    this._contas.update((lista) => [__spreadValues({}, conta), ...lista]);
  }
  excluir(index) {
    this._contas.update((lista) => {
      const proxima = [...lista];
      proxima.splice(index, 1);
      return proxima;
    });
  }
};
_ReceberService.\u0275fac = function ReceberService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ReceberService)();
};
_ReceberService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReceberService, factory: _ReceberService.\u0275fac, providedIn: "root" });
var ReceberService = _ReceberService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceberService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/receber/receber.page.ts
function ReceberPage_ng_container_12_ion_list_2_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item", 18);
    \u0275\u0275listener("click", function ReceberPage_ng_container_12_ion_list_2_ion_item_1_Template_ion_item_click_0_listener() {
      const c_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selecionarCliente(c_r5));
    });
    \u0275\u0275elementStart(1, "ion-label")(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r5.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.endereco);
  }
}
function ReceberPage_ng_container_12_ion_list_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-list", 16);
    \u0275\u0275template(1, ReceberPage_ng_container_12_ion_list_2_ion_item_1_Template, 6, 2, "ion-item", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.clientesFiltrados());
  }
}
function ReceberPage_ng_container_12_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, " Nenhum cliente encontrado para esta pesquisa. ");
    \u0275\u0275elementEnd();
  }
}
function ReceberPage_ng_container_12_ion_item_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item", 20)(1, "ion-label")(2, "small");
    \u0275\u0275text(3, "Cliente selecionado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ion-button", 21);
    \u0275\u0275listener("click", function ReceberPage_ng_container_12_ion_item_4_Template_ion_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.limparClienteSelecionado());
    });
    \u0275\u0275text(7, "Limpar");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.conta.cliente);
  }
}
function ReceberPage_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "ion-searchbar", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ReceberPage_ng_container_12_Template_ion_searchbar_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.termoBuscaCliente, $event) || (ctx_r2.termoBuscaCliente = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, ReceberPage_ng_container_12_ion_list_2_Template, 2, 1, "ion-list", 13)(3, ReceberPage_ng_container_12_p_3_Template, 2, 0, "p", 14)(4, ReceberPage_ng_container_12_ion_item_4_Template, 8, 1, "ion-item", 15);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.termoBuscaCliente);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.clientesFiltrados().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.termoBuscaCliente.trim() && ctx_r2.clientesFiltrados().length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.conta.cliente);
  }
}
function ReceberPage_ion_item_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label", 6);
    \u0275\u0275text(2, "Cliente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ion-input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function ReceberPage_ion_item_13_Template_ion_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.conta.cliente, $event) || (ctx_r2.conta.cliente = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.conta.cliente);
  }
}
function ReceberPage_ion_list_34_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p")(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ion-button", 24);
    \u0275\u0275listener("click", function ReceberPage_ion_list_34_ion_item_1_Template_ion_button_click_11_listener() {
      const i_r9 = \u0275\u0275restoreView(_r8).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.excluir(i_r9));
    });
    \u0275\u0275text(12, " Excluir ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r10.cliente);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Vencimento: ", item_r10.vencimento);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Pagamento: ", item_r10.pagamento);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Valor: R$ ", item_r10.valor);
  }
}
function ReceberPage_ion_list_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-list");
    \u0275\u0275template(1, ReceberPage_ion_list_34_ion_item_1_Template, 13, 4, "ion-item", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.receberService.contasReceber());
  }
}
function ReceberPage_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-card-content");
    \u0275\u0275text(1, " Nenhuma conta a receber cadastrada. ");
    \u0275\u0275elementEnd();
  }
}
var _ReceberPage = class _ReceberPage {
  constructor(cadastroService, receberService) {
    this.cadastroService = cadastroService;
    this.receberService = receberService;
    this.conta = {
      cliente: "",
      vencimento: "",
      pagamento: "",
      valor: null
    };
    this.termoBuscaCliente = "";
    this.clientesCadastrados = computed(() => this.cadastroService.listaCadastros().filter((c) => c.tipo.trim().toUpperCase() === "C"), ...ngDevMode ? [{ debugName: "clientesCadastrados" }] : []);
  }
  /** Filtra por nome ou endereço só quando há texto digitado. */
  clientesFiltrados() {
    const termo = this.termoBuscaCliente.trim().toLowerCase();
    if (!termo) {
      return [];
    }
    return this.clientesCadastrados().filter((c) => c.nome.toLowerCase().includes(termo) || c.endereco.toLowerCase().includes(termo));
  }
  selecionarCliente(c) {
    this.conta.cliente = c.nome;
    this.termoBuscaCliente = "";
  }
  limparClienteSelecionado() {
    this.conta.cliente = "";
  }
  cadastrar() {
    const { cliente, vencimento, pagamento, valor } = this.conta;
    if (!cliente.trim() || !vencimento || !pagamento || valor === null || valor <= 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }
    this.receberService.adicionar(__spreadValues({}, this.conta));
    this.limparFormulario();
  }
  excluir(index) {
    this.receberService.excluir(index);
  }
  limparFormulario() {
    this.termoBuscaCliente = "";
    this.conta = {
      cliente: "",
      vencimento: "",
      pagamento: "",
      valor: null
    };
  }
};
_ReceberPage.\u0275fac = function ReceberPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ReceberPage)(\u0275\u0275directiveInject(CadastroService), \u0275\u0275directiveInject(ReceberService));
};
_ReceberPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReceberPage, selectors: [["app-receber"]], decls: 37, vars: 7, consts: [["listaVazia", ""], ["color", "success"], ["slot", "start"], ["defaultHref", "/menu"], [1, "ion-padding"], [4, "ngIf"], ["position", "stacked"], ["type", "date", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "0.00", 3, "ngModelChange", "ngModel"], ["expand", "block", 1, "ion-margin-top", 3, "click"], ["expand", "block", "fill", "outline", "color", "medium", 3, "click"], [4, "ngIf", "ngIfElse"], ["debounce", "200", "placeholder", "Pesq. cliente (nome ou end.)", "animated", "true", 3, "ngModelChange", "ngModel"], ["class", "ion-no-padding", 4, "ngIf"], ["class", "ion-padding ion-text-wrap", 4, "ngIf"], ["lines", "full", 4, "ngIf"], [1, "ion-no-padding"], ["button", "", "detail", "true", 3, "click", 4, "ngFor", "ngForOf"], ["button", "", "detail", "true", 3, "click"], [1, "ion-padding", "ion-text-wrap"], ["lines", "full"], ["fill", "clear", "slot", "end", "size", "small", 3, "click"], ["placeholder", "Digite o nome do cliente", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["fill", "clear", "color", "danger", "slot", "end", 3, "click"]], template: function ReceberPage_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
    \u0275\u0275element(3, "ion-back-button", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Contas a Receber");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 4)(7, "ion-card")(8, "ion-card-header")(9, "ion-card-title");
    \u0275\u0275text(10, "Nova Conta a Receber");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "ion-card-content");
    \u0275\u0275template(12, ReceberPage_ng_container_12_Template, 5, 4, "ng-container", 5)(13, ReceberPage_ion_item_13_Template, 4, 1, "ion-item", 5);
    \u0275\u0275elementStart(14, "ion-item")(15, "ion-label", 6);
    \u0275\u0275text(16, "Vencimento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "ion-input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function ReceberPage_Template_ion_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.vencimento, $event) || (ctx.conta.vencimento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "ion-item")(19, "ion-label", 6);
    \u0275\u0275text(20, "Pagamento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "ion-input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function ReceberPage_Template_ion_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.pagamento, $event) || (ctx.conta.pagamento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "ion-item")(23, "ion-label", 6);
    \u0275\u0275text(24, "Valor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "ion-input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function ReceberPage_Template_ion_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.valor, $event) || (ctx.conta.valor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "ion-button", 9);
    \u0275\u0275listener("click", function ReceberPage_Template_ion_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.cadastrar());
    });
    \u0275\u0275text(27, " Salvar Conta ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "ion-button", 10);
    \u0275\u0275listener("click", function ReceberPage_Template_ion_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.limparFormulario());
    });
    \u0275\u0275text(29, " Limpar ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "ion-card")(31, "ion-card-header")(32, "ion-card-title");
    \u0275\u0275text(33, "Lista de Contas a Receber");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, ReceberPage_ion_list_34_Template, 2, 1, "ion-list", 11)(35, ReceberPage_ng_template_35_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listaVazia_r11 = \u0275\u0275reference(36);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngIf", ctx.clientesCadastrados().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx.clientesCadastrados().length === 0);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.vencimento);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.pagamento);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.valor);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngIf", ctx.receberService.contasReceber().length > 0)("ngIfElse", listaVazia_r11);
  }
}, dependencies: [
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonBackButton,
  IonButtons,
  IonSearchbar,
  CommonModule,
  NgForOf,
  NgIf,
  FormsModule,
  NgControlStatus,
  NgModel
], encapsulation: 2 });
var ReceberPage = _ReceberPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReceberPage, [{
    type: Component,
    args: [{ selector: "app-receber", standalone: true, imports: [
      IonContent,
      IonHeader,
      IonTitle,
      IonToolbar,
      IonItem,
      IonLabel,
      IonInput,
      IonButton,
      IonCard,
      IonCardHeader,
      IonCardTitle,
      IonCardContent,
      IonList,
      IonBackButton,
      IonButtons,
      IonSearchbar,
      CommonModule,
      FormsModule
    ], template: '<ion-header>\r\n  <ion-toolbar color="success">\r\n    <ion-buttons slot="start">\r\n      <ion-back-button defaultHref="/menu"></ion-back-button>\r\n    </ion-buttons>\r\n    <ion-title>Contas a Receber</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Nova Conta a Receber</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-card-content>\r\n      <ng-container *ngIf="clientesCadastrados().length > 0">\r\n        <ion-searchbar\r\n          [(ngModel)]="termoBuscaCliente"\r\n          debounce="200"\r\n          placeholder="Pesq. cliente (nome ou end.)"\r\n          animated="true"\r\n        ></ion-searchbar>\r\n\r\n\r\n        <ion-list *ngIf="clientesFiltrados().length > 0" class="ion-no-padding">\r\n          <ion-item button detail="true" *ngFor="let c of clientesFiltrados()" (click)="selecionarCliente(c)">\r\n            <ion-label>\r\n              <h3>{{ c.nome }}</h3>\r\n              <p>{{ c.endereco }}</p>\r\n            </ion-label>\r\n          </ion-item>\r\n        </ion-list>\r\n\r\n        <p *ngIf="termoBuscaCliente.trim() && clientesFiltrados().length === 0" class="ion-padding ion-text-wrap">\r\n          Nenhum cliente encontrado para esta pesquisa.\r\n        </p>\r\n\r\n        <ion-item *ngIf="conta.cliente" lines="full">\r\n          <ion-label>\r\n            <small>Cliente selecionado</small>\r\n            <h3>{{ conta.cliente }}</h3>\r\n          </ion-label>\r\n          <ion-button fill="clear" slot="end" size="small" (click)="limparClienteSelecionado()">Limpar</ion-button>\r\n        </ion-item>\r\n      </ng-container>\r\n\r\n      <ion-item *ngIf="clientesCadastrados().length === 0">\r\n        <ion-label position="stacked">Cliente</ion-label>\r\n        <ion-input [(ngModel)]="conta.cliente" placeholder="Digite o nome do cliente"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Vencimento</ion-label>\r\n        <ion-input [(ngModel)]="conta.vencimento" type="date"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Pagamento</ion-label>\r\n        <ion-input [(ngModel)]="conta.pagamento" type="date"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Valor</ion-label>\r\n        <ion-input [(ngModel)]="conta.valor" type="number" placeholder="0.00"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-button expand="block" class="ion-margin-top" (click)="cadastrar()">\r\n        Salvar Conta\r\n      </ion-button>\r\n\r\n      <ion-button expand="block" fill="outline" color="medium" (click)="limparFormulario()">\r\n        Limpar\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Lista de Contas a Receber</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-list *ngIf="receberService.contasReceber().length > 0; else listaVazia">\r\n      <ion-item *ngFor="let item of receberService.contasReceber(); let i = index">\r\n        <ion-label>\r\n          <h2>{{ item.cliente }}</h2>\r\n          <p>Vencimento: {{ item.vencimento }}</p>\r\n          <p>Pagamento: {{ item.pagamento }}</p>\r\n          <p><strong>Valor: R$ {{ item.valor }}</strong></p>\r\n        </ion-label>\r\n        <ion-button fill="clear" color="danger" slot="end" (click)="excluir(i)">\r\n          Excluir\r\n        </ion-button>\r\n      </ion-item>\r\n    </ion-list>\r\n\r\n    <ng-template #listaVazia>\r\n      <ion-card-content>\r\n        Nenhuma conta a receber cadastrada.\r\n      </ion-card-content>\r\n    </ng-template>\r\n  </ion-card>\r\n</ion-content>\r\n' }]
  }], () => [{ type: CadastroService }, { type: ReceberService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReceberPage, { className: "ReceberPage", filePath: "src/app/receber/receber.page.ts", lineNumber: 51 });
})();
export {
  ReceberPage
};
//# sourceMappingURL=receber.page-C4ZP7KBE.js.map
