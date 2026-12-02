import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';

import { contato } from '../../core/empresa';
import { whatsappLink } from '../../core/whatsapp';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { assuntos, canais } from './contato.data';

const obrigatorio = [Validators.required, Validators.pattern(/\S/)];

@Component({
  selector: 'app-contato',
  imports: [Icon, PageHero, ReactiveFormsModule],
  templateUrl: './contato.html',
})
export class Contato {
  protected readonly canais = canais;
  protected readonly assuntos = assuntos;
  /** Endereço fixo do próprio site, por isso pode ser marcado como seguro. */
  protected readonly mapa = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    contato.mapaEmbutido,
  );

  protected readonly form = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: obrigatorio }),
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

    const { nome, assunto, mensagem } = this.form.getRawValue();
    const texto = [
      `Olá, Vivi! Meu nome é ${nome.trim()}.`,
      ...(assunto ? [`Assunto: ${assunto}`] : []),
      '',
      mensagem.trim(),
    ].join('\n');

    window.open(whatsappLink(texto), '_blank', 'noopener,noreferrer');
  }
}
