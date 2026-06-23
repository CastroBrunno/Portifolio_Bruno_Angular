import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  infos = [
    { label: 'localização', value: 'Monte Mor, São Paulo — BR', link: null },
    { label: 'e-mail',      value: 'brunocastroleandro@gmail.com', link: 'mailto:brunocastroleandro@gmail.com' },
    { label: 'telefone',    value: '(19) 98835-8716', link: 'tel:+5519988358716' },
    { label: 'inglês',      value: 'Conversacional', link: null },
    { label: 'github',      value: 'github.com/CastroBrunno', link: 'https://github.com/CastroBrunno' },
    { label: 'linkedin',    value: 'linkedin.com/in/bruno-sousa-271764188', link: 'https://linkedin.com/in/bruno-sousa-271764188' },
  ];

  stats = [
    { num: '3+',  desc: 'Anos em T.I.' },
    { num: '23',  desc: 'Anos de idade' },
    { num: 'BE',  desc: 'Back-End Dev' },
    { num: 'EN',  desc: 'Inglês conversacional' },
  ];
}
