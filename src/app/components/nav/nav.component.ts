import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent {
  links = [
    { label: 'sobre',      href: '#about' },
    { label: 'skills',     href: '#skills' },
    { label: 'experiência',href: '#experience' },
    { label: 'educação',   href: '#education' },
    { label: 'projetos',   href: '#projects' },
    { label: 'contato',    href: '#contact' },
  ];

  scrollTo(href: string, event: Event): void {
    event.preventDefault();
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}
