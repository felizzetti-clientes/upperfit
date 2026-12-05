'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { Icon } from './brand';

export default function ContactForm({whatsapp, endpoint}: {whatsapp:string;endpoint:string}) {
  const [draft, setDraft] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const hint = endpoint ? 'Preencha os campos para falar com a equipe.' : 'Preencha os campos para preparar uma mensagem e concluir a conversa no WhatsApp.';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('nome')).trim();
    const message = String(data.get('mensagem')).trim();
    const phone = String(data.get('telefone')).trim();
    const fields = [
      ['nome', name ? '' : 'Informe seu nome.'],
      ['telefone', /^\d{8,15}$/.test(phone.replace(/\D/g, '')) ? '' : 'Informe um telefone com 8 a 15 dígitos.'],
      ['mensagem', message ? '' : 'Escreva sua mensagem.'],
    ];
    for (const [key, error] of fields) {
      if (!error) continue;
      event.preventDefault();
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(error);
      field.reportValidity();
      return;
    }
    if (endpoint) return;
    event.preventDefault();
    const text = ['Olá, equipe Upper Fit!', '', 'Nome: ' + name, 'Telefone: ' + phone, 'E-mail: ' + data.get('email'),
      'Assunto: ' + data.get('assunto'), '', message].join('\n');
    setDraft(whatsapp + '?text=' + encodeURIComponent(text));
  }

  return <form className="contact-form" onSubmit={handleSubmit} method="post" action={endpoint || undefined}
    aria-labelledby="form-title" aria-describedby="form-hint" onInput={event => {
      const field = event.target as HTMLInputElement;
      field.setCustomValidity?.('');
      setDraft('');
    }}>
    <h2 id="form-title">Escreva sua mensagem</h2>
    <p id="form-hint">{hint}</p>
    <noscript><style>{'.contact-form fieldset {display:none}'}</style><p>Use os canais de atendimento para falar com a academia.</p></noscript>
    <fieldset disabled={!ready}>
      <label>Nome<input name="nome" autoComplete="name" maxLength={120} required /></label>
      <div className="contact-fields">
        <label>Telefone ou WhatsApp<input name="telefone" type="tel" autoComplete="tel" maxLength={24} required /></label>
        <label>E-mail<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Assunto<select name="assunto" defaultValue="" required><option value="">Selecione um assunto</option>
        <option>Planos e matrícula</option><option>Aulas e horários</option><option>Visita à academia</option><option>Outros assuntos</option>
      </select></label>
      <label>Mensagem<textarea name="mensagem" rows={4} maxLength={2000} required /></label>
      <button className="cta cta-primary" type="submit">{endpoint ? 'Enviar mensagem' : 'Preparar mensagem'}<Icon name="arrow" /></button>
    </fieldset>
    <div className="draft-status" aria-live="polite">{draft && <><p>Mensagem pronta para abrir no WhatsApp.</p><a className="cta cta-line" href={draft} target="_blank" rel="noopener noreferrer">Abrir mensagem no WhatsApp <Icon name="whatsapp" /></a></>}</div>
  </form>;
}

