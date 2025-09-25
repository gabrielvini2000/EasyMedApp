import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface MenuItem {
  id: string;
  title: string;
  icon: string;
  route: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  @Input() isCollapsed = false;
  @Output() menuClicked = new EventEmitter<void>();
  
  activeMenu: string | null = null;
  
  menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: 'fas fa-home',
      route: '/dashboard'
    },
    {
      id: 'pacientes',
      title: 'Pacientes',
      icon: 'fas fa-users',
      route: '/dashboard/pacientes'
    },
    {
      id: 'consultas',
      title: 'Consultas',
      icon: 'fas fa-calendar-check',
      route: '/dashboard/consultas'
    },
    {
      id: 'financeiro',
      title: 'Financeiro',
      icon: 'fas fa-chart-line',
      route: '/dashboard/financeiro',
      children: [
        {
          id: 'receitas',
          title: 'Receitas',
          icon: 'fas fa-arrow-down',
          route: '/dashboard/financeiro/receitas'
        },
        {
          id: 'despesas',
          title: 'Despesas',
          icon: 'fas fa-arrow-up',
          route: '/dashboard/financeiro/despesas'
        },
        {
          id: 'relatorios',
          title: 'Relatórios',
          icon: 'fas fa-file-invoice',
          route: '/dashboard/financeiro/relatorios'
        }
      ]
    },
    {
      id: 'medicos',
      title: 'Médicos',
      icon: 'fas fa-user-md',
      route: '/dashboard/medicos'
    },
    {
      id: 'configuracoes',
      title: 'Configurações',
      icon: 'fas fa-cog',
      route: '/dashboard/configuracoes'
    }
  ];

  constructor(private router: Router) {}

  onMenuItemClick(item: MenuItem, event: Event): void {
    event.preventDefault(); // Prevenir comportamento padrão
    
    if (item.children) {
      this.toggleSubMenu(item.id);
    } else {
      this.router.navigate([item.route]);
      this.menuClicked.emit(); // Fechar sidebar em mobile
    }
  }

  toggleSubMenu(menuId: string): void {
    this.activeMenu = this.activeMenu === menuId ? null : menuId;
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }
}