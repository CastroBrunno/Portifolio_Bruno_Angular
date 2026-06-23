import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  title: string;
  tags: { label: string; highlight: boolean }[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: '// Back-End',
      tags: [
        { label: 'Java',         highlight: true },
        { label: 'Spring Boot',  highlight: true },
        { label: 'Node.js',      highlight: true },
        { label: 'JPA Hibernate',highlight: true },
        { label: 'Swagger',      highlight: false },
        { label: 'REST APIs',    highlight: false },
      ]
    },
    {
      title: '// Front-End',
      tags: [
        { label: 'JavaScript', highlight: true },
        { label: 'Angular',    highlight: true },
        { label: 'TypeScript', highlight: false },
        { label: 'HTML5',      highlight: false },
        { label: 'CSS3 / SCSS',highlight: false },
      ]
    },
    {
      title: '// Database',
      tags: [
        { label: 'PostgreSQL', highlight: true },
        { label: 'MySQL',      highlight: false },
        { label: 'SQL',        highlight: false },
      ]
    },
    {
      title: '// Infra & Tools',
      tags: [
        { label: 'ERP Datasul (TOTVS)', highlight: true },
        { label: 'Active Directory',    highlight: false },
        { label: 'Git',                 highlight: false },
        { label: 'GitHub',              highlight: false },
        { label: 'Linux',               highlight: false },
        { label: 'Suporte T.I.',        highlight: false },
        { label: 'Redes',               highlight: false },
      ]
    }
  ];
}
