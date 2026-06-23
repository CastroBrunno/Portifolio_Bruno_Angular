import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  icon: string;
  title: string;
  description: string;
  techs: string[];
  githubUrl: string;
  demoUrl: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      icon: '☕',
      title: 'Projeto Java / Spring',
      description: 'API REST desenvolvida em Java com Spring Boot para gerenciamento de autenticação de usuários. Integrada ao PostgreSQL, a API oferece endpoints para cadastro de novos usuários e login de usuários já registrados, com validação de credenciais e controle de acesso seguro.',
      techs: ['Java', 'Spring Boot', 'PostgreSQL', 'Swagger'],
      githubUrl: 'https://github.com/CastroBrunno/API-Funcionarios-Spring',
      demoUrl: '#'
    },
    {
      icon: '⚡',
      title: 'API Node.js',
      description: 'Coloque aqui um projeto back-end com Node.js. CRUD completo, autenticação JWT, integração com banco? Descreva e adicione o link do GitHub.',
      techs: ['Node.js', 'JavaScript', 'PostgreSQL', 'REST'],
      githubUrl: 'https://github.com/CastroBrunno',
      demoUrl: '#'
    },
    {
      icon: '🌐',
      title: 'App Angular',
      description: 'Interface web do sistema de aluguel de carros AluCar, desenvolvida consumindo a Auth API. Implementa o fluxo completo de autenticação — login para usuários já cadastrados e cadastro para novos usuários — com validação de formulários integrada às regras de negócio da API. Após autenticação bem-sucedida, redireciona o usuário para a plataforma de aluguel.',
      techs: ['Angular', 'TypeScript', 'SCSS'],
      githubUrl: 'https://github.com/CastroBrunno/alucar-front',
      demoUrl: '#'
    }
  ];
}
