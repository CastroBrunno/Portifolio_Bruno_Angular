import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  socials = [
    { label: 'GitHub',   href: 'https://github.com/CastroBrunno',                  icon: 'github'   },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/bruno-sousa-271764188',     icon: 'linkedin' },
    { label: 'E-mail',   href: 'mailto:brunocastroleandro@gmail.com',               icon: 'email'    },
    { label: 'Telefone', href: 'tel:+5519988358716',                                icon: 'phone'    },
  ];
}
