import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { whatsappLink } from '../../core/whatsapp';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../../shared/ui/logo/logo';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { assuntos, canais } from './contato.data';

const obrigatorio = [Validators.required, Validators.pattern(/\S/)];

@Component({
  selector: 'app-contato',
  imports: [Icon, Logo, PageHero, ReactiveFormsModule],
  templateUrl: './contato.html',
})
export class Contato {
  protected readonly canais = canais;
  protected readonly assuntos = assuntos;

  protected readonly form = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: obrigatorio }),
    bairro: new FormControl('', { nonNullable: true }),
    assunto: new FormControl('', { nonNullable: true }),
    mensagem: new FormControl('', { nonNullable: true, validators: obrigatorio }),
  });

  private readonly tentouEnviar = signal(false);

  protected invalido(campo: 'nome' | 'mensagem') {
    return this.tentouEnviar() && this.form.controls[campo].invalid;
  }

  // O site não tem servidor: o envio abre o WhatsApp da Vivi com a mensagem escrita.
  protected enviar() {
    this.tentouEnviar.set(true);
    if (this.form.invalid) {
      document.getElementById(this.form.controls.nome.invalid ? 'nome' : 'mensagem')?.focus();
      return;
    }

    const { nome, bairro, assunto, mensagem } = this.form.getRawValue();
    const texto = [
      `Olá, Vivi! Meu nome é ${nome.trim()}.`,
      ...(assunto ? [`Assunto: ${assunto}`] : []),
      ...(bairro.trim() ? [`Bairro: ${bairro.trim()}`] : []),
      '',
      mensagem.trim(),
    ].join('\n');

    window.open(whatsappLink(texto), '_blank', 'noopener,noreferrer');
  }
}
