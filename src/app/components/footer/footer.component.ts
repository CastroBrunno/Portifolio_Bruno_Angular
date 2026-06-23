import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <div class="footer-txt">© 2025 <span>Bruno Leandro de Castro Sousa</span> — Todos os direitos reservados</div>
      <div class="footer-txt">Monte Mor, SP · Feito com <span>♥</span> e muito café ☕</div>
    </footer>
  `,
  styles: [`
    footer {
      padding: 2rem 4rem;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .footer-txt {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--muted);
      span { color: var(--accent); }
    }
    @media (max-width: 900px) {
      footer { flex-direction: column; gap: 0.5rem; text-align: center; padding: 1.5rem; }
    }
  `]
})
export class FooterComponent {}
