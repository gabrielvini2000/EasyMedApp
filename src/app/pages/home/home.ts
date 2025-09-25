import { Component, signal, Inject, PLATFORM_ID, AfterViewInit, Renderer2  } from '@angular/core';
import { Header } from '../../components/home-components/header/header'; // Ajuste o caminho se necessário
import { Hero } from '../../components/home-components/hero/hero';
import { Features } from '../../components/home-components/features/features';
import { About} from '../../components/home-components/about/about';
import { Pricing } from '../../components/home-components/pricing/pricing';
import { Cta } from '../../components/home-components/cta/cta';
import { Footer } from '../../components/home-components/footer/footer';
import { DOCUMENT } from '@angular/common';
import { isPlatformBrowser } from '@angular/common'; 

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [
    Header,
    Hero,
    Features,
    About,
    Pricing,
    Cta,
    Footer,
    
    
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss' 
})
export class Home implements AfterViewInit { // Implementa AfterViewInit
  protected readonly title = signal('fullmed-landing');

  // Injeta as dependências necessárias
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object, // Para verificar a plataforma
    @Inject(DOCUMENT) private document: Document,   // Para acessar o DOM no navegador
    private renderer: Renderer2                      // Para manipulação segura do DOM
  ) {}

  // Este método é chamado após a view ser inicializada
  ngAfterViewInit(): void {
    // Executa a lógica apenas no navegador (client-side)
    if (isPlatformBrowser(this.platformId)) {
      this.initScrollAnimations();
      this.initSmoothScrolling();
    }
  }

  // Função para inicializar as animações ao rolar
  private initScrollAnimations(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Usa Renderer2 para adicionar a classe de forma segura
          this.renderer.addClass(entry.target, 'animate');
        }
      });
    }, {
      threshold: 0.1
    });

    // Encontra todos os elementos com a classe 'animate-on-scroll'
    // e começa a observá-los
    const elements = this.document.querySelectorAll('.animate-on-scroll');
    elements.forEach(element => {
      observer.observe(element);
    });
  }

  // Função para inicializar o smooth scrolling nos links de âncora
  private initSmoothScrolling(): void {
    // Encontra todos os links que começam com '#'
    const anchorLinks = this.document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
      // Adiciona um listener de clique a cada link
      anchor.addEventListener('click', (e: Event) => {
        // Previne o comportamento padrão do link
        e.preventDefault();
        
        // Pega o elemento alvo do link (ex: '#features')
        const target = e.target as HTMLAnchorElement;
        const targetId = target.getAttribute('href')?.substring(1); // Remove o '#'
        
        // Se tiver um ID válido
        if (targetId) {
          // Encontra o elemento correspondente na página
          const targetElement = this.document.getElementById(targetId);
          // Se o elemento existir, faz o scroll suave até ele
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }
}