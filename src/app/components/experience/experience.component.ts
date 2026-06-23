import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  period: string;
  role: string;
  company: string;
  items: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      period: '2025 — atual',
      role: 'Estagiário em Sistemas',
      company: '// EPTV Campinas · Campinas, SP',
      items: [
        'Controle e suporte de usuários no sistema ERP Datasul (TOTVS)',
        'Manutenção, configuração e otimização do sistema para demandas operacionais',
        'Análise e resolução de chamados técnicos em colaboração com a equipe de T.I.',
        'Melhoria de fluxos e desempenho de processos internos',
      ]
    },
    {
      period: '02/2023 — 10/2024',
      role: 'Assessor de T.I.',
      company: '// Prefeitura Municipal de Monte Mor · Monte Mor, SP',
      items: [
        'Suporte técnico local e remoto aos usuários',
        'Manutenção de hardware e software de computadores',
        'Gerenciamento de contas via Active Directory',
        'Infraestrutura de rede de internet',
        'Instalação e manutenção de câmeras de segurança e monitoramento',
      ]
    },
    {
      period: '06/2021 — 12/2022',
      role: 'Estagiário em T.I.',
      company: '// Prefeitura Municipal de Monte Mor · Monte Mor, SP',
      items: [
        'Suporte técnico local e remoto',
        'Manutenção de hardware e software',
        'Gerenciamento de contas no Active Directory',
      ]
    }
  ];
}
