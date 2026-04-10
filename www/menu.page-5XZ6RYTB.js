import {
  CommonModule,
  Component,
  FormsModule,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonList,
  IonTitle,
  IonToolbar,
  Router,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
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

// src/app/menu/menu.page.ts
var _MenuPage = class _MenuPage {
  constructor(router) {
    this.router = router;
  }
  /** Navega para `/${rota}`; ex.: `lista-cadastros` → `/lista-cadastros`. */
  navegar(rota) {
    this.router.navigate([`/${rota}`]);
  }
};
_MenuPage.\u0275fac = function MenuPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MenuPage)(\u0275\u0275directiveInject(Router));
};
_MenuPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MenuPage, selectors: [["app-menu"]], decls: 19, vars: 0, consts: [["color", "primary"], [1, "ion-padding"], [1, "ion-text-center"], ["lines", "none"], ["expand", "block", "color", "secondary", 1, "ion-margin-bottom", 3, "click"], ["expand", "block", "color", "secondary", "fill", "outline", 1, "ion-margin-bottom", 3, "click"], ["expand", "block", "color", "success", 1, "ion-margin-bottom", 3, "click"], ["expand", "block", "color", "warning", 1, "ion-margin-bottom", 3, "click"], ["expand", "block", "fill", "clear", "color", "medium", 3, "click"]], template: function MenuPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title");
    \u0275\u0275text(3, "Menu Financeiro");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(4, "ion-content", 1)(5, "div", 2)(6, "h2");
    \u0275\u0275text(7, "O que deseja fazer?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "ion-list", 3)(9, "ion-button", 4);
    \u0275\u0275listener("click", function MenuPage_Template_ion_button_click_9_listener() {
      return ctx.navegar("cadastro");
    });
    \u0275\u0275text(10, " Cadastro (Cliente/Fornecedor) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "ion-button", 5);
    \u0275\u0275listener("click", function MenuPage_Template_ion_button_click_11_listener() {
      return ctx.navegar("lista-cadastros");
    });
    \u0275\u0275text(12, " Lista Clientes / Fornecedores ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "ion-button", 6);
    \u0275\u0275listener("click", function MenuPage_Template_ion_button_click_13_listener() {
      return ctx.navegar("receber");
    });
    \u0275\u0275text(14, " Contas a Receber ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "ion-button", 7);
    \u0275\u0275listener("click", function MenuPage_Template_ion_button_click_15_listener() {
      return ctx.navegar("pagar");
    });
    \u0275\u0275text(16, " Contas a Pagar ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "ion-button", 8);
    \u0275\u0275listener("click", function MenuPage_Template_ion_button_click_17_listener() {
      return ctx.navegar("login");
    });
    \u0275\u0275text(18, " Sair ");
    \u0275\u0275elementEnd()();
  }
}, dependencies: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, CommonModule, FormsModule], encapsulation: 2 });
var MenuPage = _MenuPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuPage, [{
    type: Component,
    args: [{ selector: "app-menu", standalone: true, imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonIcon, CommonModule, FormsModule], template: `<ion-header>\r
  <ion-toolbar color="primary">\r
    <ion-title>Menu Financeiro</ion-title>\r
  </ion-toolbar>\r
</ion-header>\r
\r
<ion-content class="ion-padding">\r
  <div class="ion-text-center">\r
    <h2>O que deseja fazer?</h2>\r
  </div>\r
\r
  <ion-list lines="none">\r
    <!-- Abre o formul\xE1rio; os dados salvos v\xE3o para o CadastroService -->\r
    <ion-button expand="block" color="secondary" class="ion-margin-bottom" (click)="navegar('cadastro')">\r
      Cadastro (Cliente/Fornecedor)\r
    </ion-button>\r
\r
    <!-- Abre a p\xE1gina que l\xEA a mesma lista do servi\xE7o (outra rota/tela) -->\r
    <ion-button expand="block" color="secondary" fill="outline" class="ion-margin-bottom" (click)="navegar('lista-cadastros')">\r
      Lista Clientes / Fornecedores\r
    </ion-button>\r
\r
    <ion-button expand="block" color="success" class="ion-margin-bottom" (click)="navegar('receber')">\r
      Contas a Receber\r
    </ion-button>\r
\r
    <ion-button expand="block" color="warning" class="ion-margin-bottom" (click)="navegar('pagar')">\r
      Contas a Pagar\r
    </ion-button>\r
  </ion-list>\r
\r
  <ion-button expand="block" fill="clear" color="medium" (click)="navegar('login')">\r
    Sair\r
  </ion-button>\r
</ion-content>\r
` }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MenuPage, { className: "MenuPage", filePath: "src/app/menu/menu.page.ts", lineNumber: 18 });
})();
export {
  MenuPage
};
//# sourceMappingURL=menu.page-5XZ6RYTB.js.map
