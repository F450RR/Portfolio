import { Component } from '@angular/core';
import { NavComponent } from '../nav/nav';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NavComponent],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {}