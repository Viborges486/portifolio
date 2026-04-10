/**
 * Tela de formulário: inclui cliente/fornecedor.
 * A lista em si fica em `lista-cadastros`; aqui só captamos dados e chamamos o serviço.
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { CadastroService } from '../services/cadastro.service';



@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBackButton, IonButtons, CommonModule, FormsModule, RouterLink]

})

export class CadastroPage {

  /** Objeto ligado ao formulário via `[(ngModel)]`. */
  entidade = {
    nome: '',
    tipo: '',
    endereco: ''
  };
  /** `readonly` + público: o HTML precisa ler `cadastroService` (ex.: contador na lista). */
  constructor(readonly cadastroService: CadastroService) {}
  /**
   * Valida campos, envia cópia dos dados ao serviço (lista compartilhada) e limpa o form.
   */

  cadastrar() {
    const { nome, tipo, endereco } = this.entidade;
    if (!nome.trim() || !tipo.trim() || !endereco.trim()) {
      alert('Preencha todos os campos!');
      return;
    }
    this.cadastroService.adicionar({ ...this.entidade });
    this.limparFormulario();
  }

  limparFormulario() {
    this.entidade = {
      nome: '',
      tipo: '',
      endereco: ''
    };
  }
}

