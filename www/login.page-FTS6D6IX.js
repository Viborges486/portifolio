import {
  CommonModule,
  Component,
  FormsModule,
  IonButton,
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
  Router,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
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
import "./chunk-WDMUDEB6.js";

// src/app/login/login.page.ts
var _LoginPage = class _LoginPage {
  constructor(router) {
    this.router = router;
    this.usuario = {
      nome: "",
      senha: ""
    };
  }
  avancar() {
    if (this.usuario.nome.trim() && this.usuario.senha.trim()) {
      this.router.navigate(["/menu"]);
    } else {
      alert("Por favor, preencha todos os campos!");
    }
  }
};
_LoginPage.\u0275fac = function LoginPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LoginPage)(\u0275\u0275directiveInject(Router));
};
_LoginPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginPage, selectors: [["app-login"]], decls: 25, vars: 2, consts: [["color", "primary"], [1, "ion-padding"], [1, "ion-text-center"], ["position", "stacked"], ["placeholder", "Seu nome", "type", "text", 3, "ngModelChange", "ngModel"], [1, "ion-margin-top"], ["placeholder", "Sua senha", "type", "password", 3, "ngModelChange", "ngModel"], ["expand", "block", 1, "ion-margin-top", 3, "click"]], template: function LoginPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title");
    \u0275\u0275text(3, "Acesso Financeiro");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(4, "ion-content", 1)(5, "div", 2)(6, "h2");
    \u0275\u0275text(7, "Bem-vindo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Por favor, fa\xE7a o login para continuar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "ion-card")(11, "ion-card-header")(12, "ion-card-title");
    \u0275\u0275text(13, "Login");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "ion-card-content")(15, "ion-item")(16, "ion-label", 3);
    \u0275\u0275text(17, "Nome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "ion-input", 4);
    \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_ion_input_ngModelChange_18_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.usuario.nome, $event) || (ctx.usuario.nome = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "ion-item", 5)(20, "ion-label", 3);
    \u0275\u0275text(21, "Senha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "ion-input", 6);
    \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_ion_input_ngModelChange_22_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.usuario.senha, $event) || (ctx.usuario.senha = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "ion-button", 7);
    \u0275\u0275listener("click", function LoginPage_Template_ion_button_click_23_listener() {
      return ctx.avancar();
    });
    \u0275\u0275text(24, " Avan\xE7ar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(18);
    \u0275\u0275twoWayProperty("ngModel", ctx.usuario.nome);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.usuario.senha);
  }
}, dependencies: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, CommonModule, FormsModule, NgControlStatus, NgModel], encapsulation: 2 });
var LoginPage = _LoginPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPage, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, CommonModule, FormsModule], template: '<ion-header>\r\n  <ion-toolbar color="primary">\r\n    <ion-title>Acesso Financeiro</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n  <div class="ion-text-center">\r\n    <h2>Bem-vindo</h2>\r\n    <p>Por favor, fa\xE7a o login para continuar</p>\r\n  </div>\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Login</ion-card-title>\r\n    </ion-card-header>\r\n\r\n    <ion-card-content>\r\n      <ion-item>\r\n        <ion-label position="stacked">Nome</ion-label>\r\n        <ion-input [(ngModel)]="usuario.nome" placeholder="Seu nome" type="text"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-item class="ion-margin-top">\r\n        <ion-label position="stacked">Senha</ion-label>\r\n        <ion-input [(ngModel)]="usuario.senha" placeholder="Sua senha" type="password"></ion-input>\r\n      </ion-item>\r\n\r\n      <ion-button expand="block" class="ion-margin-top" (click)="avancar()">\r\n        Avan\xE7ar\r\n      </ion-button>\r\n    </ion-card-content>\r\n  </ion-card>\r\n</ion-content>\r\n' }]
  }], () => [{ type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/login/login.page.ts", lineNumber: 14 });
})();
export {
  LoginPage
};
//# sourceMappingURL=login.page-FTS6D6IX.js.map
