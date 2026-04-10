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
  IonList,
  IonTitle,
  IonToolbar,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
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

// src/app/pagar/pagar.page.ts
function PagarPage_ion_list_36_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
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
    \u0275\u0275elementStart(11, "ion-button", 13);
    \u0275\u0275listener("click", function PagarPage_ion_list_36_ion_item_1_Template_ion_button_click_11_listener() {
      const i_r3 = \u0275\u0275restoreView(_r2).index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.excluir(i_r3));
    });
    \u0275\u0275text(12, " Excluir ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.fornecedor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Vencimento: ", item_r5.vencimento);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Pagamento: ", item_r5.pagamento);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Valor: R$ ", item_r5.valor);
  }
}
function PagarPage_ion_list_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-list");
    \u0275\u0275template(1, PagarPage_ion_list_36_ion_item_1_Template, 13, 4, "ion-item", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.contasPagar);
  }
}
function PagarPage_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-card-content");
    \u0275\u0275text(1, " Nenhuma conta a pagar cadastrada. ");
    \u0275\u0275elementEnd();
  }
}
var _PagarPage = class _PagarPage {
  constructor() {
    this.conta = {
      fornecedor: "",
      vencimento: "",
      pagamento: "",
      valor: null
    };
    this.contasPagar = [];
  }
  cadastrar() {
    const { fornecedor, vencimento, pagamento, valor } = this.conta;
    if (!fornecedor.trim() || !vencimento || !pagamento || valor === null || valor <= 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }
    this.contasPagar.unshift(__spreadValues({}, this.conta));
    this.limparFormulario();
  }
  excluir(index) {
    this.contasPagar.splice(index, 1);
  }
  limparFormulario() {
    this.conta = {
      fornecedor: "",
      vencimento: "",
      pagamento: "",
      valor: null
    };
  }
};
_PagarPage.\u0275fac = function PagarPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PagarPage)();
};
_PagarPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PagarPage, selectors: [["app-pagar"]], decls: 39, vars: 6, consts: [["listaVazia", ""], ["color", "warning"], ["slot", "start"], ["defaultHref", "/menu"], [1, "ion-padding"], ["position", "stacked"], ["placeholder", "Nome do fornecedor", 3, "ngModelChange", "ngModel"], ["type", "date", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "0.00", 3, "ngModelChange", "ngModel"], ["expand", "block", 1, "ion-margin-top", 3, "click"], ["expand", "block", "fill", "outline", "color", "medium", 3, "click"], [4, "ngIf", "ngIfElse"], [4, "ngFor", "ngForOf"], ["fill", "clear", "color", "danger", "slot", "end", 3, "click"]], template: function PagarPage_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
    \u0275\u0275element(3, "ion-back-button", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Contas a Pagar");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 4)(7, "ion-card")(8, "ion-card-header")(9, "ion-card-title");
    \u0275\u0275text(10, "Nova Conta a Pagar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "ion-card-content")(12, "ion-item")(13, "ion-label", 5);
    \u0275\u0275text(14, "Fornecedor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "ion-input", 6);
    \u0275\u0275twoWayListener("ngModelChange", function PagarPage_Template_ion_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.fornecedor, $event) || (ctx.conta.fornecedor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "ion-item")(17, "ion-label", 5);
    \u0275\u0275text(18, "Vencimento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "ion-input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function PagarPage_Template_ion_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.vencimento, $event) || (ctx.conta.vencimento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "ion-item")(21, "ion-label", 5);
    \u0275\u0275text(22, "Pagamento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ion-input", 7);
    \u0275\u0275twoWayListener("ngModelChange", function PagarPage_Template_ion_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.pagamento, $event) || (ctx.conta.pagamento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "ion-item")(25, "ion-label", 5);
    \u0275\u0275text(26, "Valor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "ion-input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function PagarPage_Template_ion_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275twoWayBindingSet(ctx.conta.valor, $event) || (ctx.conta.valor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "ion-button", 9);
    \u0275\u0275listener("click", function PagarPage_Template_ion_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.cadastrar());
    });
    \u0275\u0275text(29, " Salvar Conta ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "ion-button", 10);
    \u0275\u0275listener("click", function PagarPage_Template_ion_button_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView(ctx.limparFormulario());
    });
    \u0275\u0275text(31, " Limpar ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "ion-card")(33, "ion-card-header")(34, "ion-card-title");
    \u0275\u0275text(35, "Lista de Contas a Pagar");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, PagarPage_ion_list_36_Template, 2, 1, "ion-list", 11)(37, PagarPage_ng_template_37_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listaVazia_r6 = \u0275\u0275reference(38);
    \u0275\u0275advance(15);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.fornecedor);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.vencimento);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.pagamento);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.conta.valor);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngIf", ctx.contasPagar.length > 0)("ngIfElse", listaVazia_r6);
  }
}, dependencies: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonBackButton, IonButtons, CommonModule, NgForOf, NgIf, FormsModule, NgControlStatus, NgModel], encapsulation: 2 });
var PagarPage = _PagarPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PagarPage, [{
    type: Component,
    args: [{ selector: "app-pagar", standalone: true, imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonBackButton, IonButtons, CommonModule, FormsModule], template: '<ion-header>\r\n  <ion-toolbar color="warning">\r\n    <ion-buttons slot="start">\r\n      <ion-back-button defaultHref="/menu"></ion-back-button>\r\n    </ion-buttons>\r\n    <ion-title>Contas a Pagar</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Nova Conta a Pagar</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-card-content>\r\n      <ion-item>\r\n        <ion-label position="stacked">Fornecedor</ion-label>\r\n        <ion-input [(ngModel)]="conta.fornecedor" placeholder="Nome do fornecedor"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Vencimento</ion-label>\r\n        <ion-input [(ngModel)]="conta.vencimento" type="date"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Pagamento</ion-label>\r\n        <ion-input [(ngModel)]="conta.pagamento" type="date"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n        <ion-label position="stacked">Valor</ion-label>\r\n        <ion-input [(ngModel)]="conta.valor" type="number" placeholder="0.00"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-button expand="block" class="ion-margin-top" (click)="cadastrar()">\r\n        Salvar Conta\r\n      </ion-button>\r\n\r\n      <ion-button expand="block" fill="outline" color="medium" (click)="limparFormulario()">\r\n        Limpar\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Lista de Contas a Pagar</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-list *ngIf="contasPagar.length > 0; else listaVazia">\r\n      <ion-item *ngFor="let item of contasPagar; let i = index">\r\n        <ion-label>\r\n          <h2>{{ item.fornecedor }}</h2>\r\n          <p>Vencimento: {{ item.vencimento }}</p>\r\n          <p>Pagamento: {{ item.pagamento }}</p>\r\n          <p><strong>Valor: R$ {{ item.valor }}</strong></p>\r\n        </ion-label>\r\n        <ion-button fill="clear" color="danger" slot="end" (click)="excluir(i)">\r\n          Excluir\r\n        </ion-button>\r\n      </ion-item>\r\n    </ion-list>\r\n\r\n    <ng-template #listaVazia>\r\n      <ion-card-content>\r\n        Nenhuma conta a pagar cadastrada.\r\n      </ion-card-content>\r\n    </ng-template>\r\n  </ion-card>\r\n</ion-content>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PagarPage, { className: "PagarPage", filePath: "src/app/pagar/pagar.page.ts", lineNumber: 20 });
})();
export {
  PagarPage
};
//# sourceMappingURL=pagar.page-MU4ZVTZL.js.map
