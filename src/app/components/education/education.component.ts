import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  courses = [
    {
      badge: 'em andamento',
      degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: '// UniFavip Wyden',
      period: '02/2024 — 08/2026'
    },
    {
      badge: 'concluído',
      degree: 'Técnico em Desenvolvimento de Sistemas',
      institution: '// Sesi Senai',
      period: '06/2021 — 12/2022'
    }
  ];
}
