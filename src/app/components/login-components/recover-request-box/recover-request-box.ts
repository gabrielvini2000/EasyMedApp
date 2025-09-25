import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-recover-request-box',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './recover-request-box.html',
  styleUrl: './recover-request-box.scss',
  animations: [
    trigger('fadeInDelayed', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('500ms 160ms ease-out', // 500ms de duração, 200ms de delay
                style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class RecoverRequestBox {

}
