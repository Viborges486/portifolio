import {
  CadastroService
} from "./chunk-CUJOBQLT.js";
import {
  CommonModule,
  Component,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
  NgForOf,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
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
  ɵɵtextInterpolate2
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
import "./chunk-WDMUDEB6.js";

// src/app/lista-cadastros/lista-cadastros.page.ts
function ListaCadastrosPage_ion_list_11_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "ion-button", 7);
    \u0275\u0275listener("click", function ListaCadastrosPage_ion_list_11_ion_item_1_Template_ion_button_click_8_listener() {
      const i_r2 = \u0275\u0275restoreView(_r1).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.excluir(i_r2));
    });
    \u0275\u0275text(9, " Excluir ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Tipo: ", item_r4.tipo == "F" ? "Fornecedor" : "Cliente", " (", item_r4.tipo, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.endereco);
  }
}
function ListaCadastrosPage_ion_list_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-list");
    \u0275\u0275template(1, ListaCadastrosPage_ion_list_11_ion_item_1_Template, 10, 4, "ion-item", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.cadastroService.listaCadastros());
  }
}
function ListaCadastrosPage_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, "Nenhum registro cadastrado ainda.");
    \u0275\u0275elementEnd();
  }
}
var _ListaCadastrosPage = class _ListaCadastrosPage {
  constructor(cadastroService) {
    this.cadastroService = cadastroService;
  }
  /** Delega ao serviço para manter a regra de exclusão num único lugar. */
  excluir(index) {
    this.cadastroService.excluir(index);
  }
};
_ListaCadastrosPage.\u0275fac = function ListaCadastrosPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ListaCadastrosPage)(\u0275\u0275directiveInject(CadastroService));
};
_ListaCadastrosPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ListaCadastrosPage, selectors: [["app-lista-cadastros"]], decls: 14, vars: 2, consts: [["listaVazia", ""], ["color", "secondary"], ["slot", "start"], ["defaultHref", "/menu"], [1, "ion-padding"], [4, "ngIf", "ngIfElse"], [4, "ngFor", "ngForOf"], ["fill", "clear", "color", "danger", "slot", "end", 3, "click"], [1, "ion-padding", "ion-text-center"]], template: function ListaCadastrosPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
    \u0275\u0275element(3, "ion-back-button", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Clientes / Fornecedores");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 4)(7, "ion-card")(8, "ion-card-header")(9, "ion-card-title");
    \u0275\u0275text(10, "Lista de cadastros");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, ListaCadastrosPage_ion_list_11_Template, 2, 1, "ion-list", 5)(12, ListaCadastrosPage_ng_template_12_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listaVazia_r5 = \u0275\u0275reference(13);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx.cadastroService.listaCadastros().length > 0)("ngIfElse", listaVazia_r5);
  }
}, dependencies: [
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonList,
  IonItem,
  IonLabel,
  IonBackButton,
  IonButtons,
  CommonModule,
  NgForOf,
  NgIf
], encapsulation: 2 });
var ListaCadastrosPage = _ListaCadastrosPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ListaCadastrosPage, [{
    type: Component,
    args: [{ selector: "app-lista-cadastros", standalone: true, imports: [
      IonContent,
      IonHeader,
      IonTitle,
      IonToolbar,
      IonButton,
      IonCard,
      IonCardHeader,
      IonCardTitle,
      IonList,
      IonItem,
      IonLabel,
      IonBackButton,
      IonButtons,
      CommonModule
    ], template: `<ion-header>
  <ion-toolbar color="secondary">
    <ion-buttons slot="start">
      <ion-back-button defaultHref="/menu"></ion-back-button>
    </ion-buttons>
    <ion-title>Clientes / Fornecedores</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content class="ion-padding">
  <ion-card>
    <ion-card-header>
      <ion-card-title>Lista de cadastros</ion-card-title>
    </ion-card-header>

    <!-- Signal: usar () em listaCadastros() para obter o array atual -->
    <ion-list *ngIf="cadastroService.listaCadastros().length > 0; else listaVazia">
      <!-- *ngFor: \`i\` \xE9 passado para excluir o item certo na lista do servi\xE7o -->
      <ion-item *ngFor="let item of cadastroService.listaCadastros(); let i = index">
        <ion-label>
          <h2>{{ item.nome }}</h2>
          <p>Tipo: {{ item.tipo == 'F' ? 'Fornecedor' : 'Cliente' }} ({{ item.tipo }})</p>
          <p>{{ item.endereco }}</p>
        </ion-label>
        <ion-button fill="clear" color="danger" slot="end" (click)="excluir(i)">
          Excluir
        </ion-button>
      </ion-item>
    </ion-list>

    <!-- Exibido quando o signal retorna array vazio -->
    <ng-template #listaVazia>
      <p class="ion-padding ion-text-center">Nenhum registro cadastrado ainda.</p>
    </ng-template>
  </ion-card>
</ion-content>
` }]
  }], () => [{ type: CadastroService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ListaCadastrosPage, { className: "ListaCadastrosPage", filePath: "src/app/lista-cadastros/lista-cadastros.page.ts", lineNumber: 46 });
})();
export {
  ListaCadastrosPage
};
//# sourceMappingURL=lista-cadastros.page-R3JJCY3P.js.map
