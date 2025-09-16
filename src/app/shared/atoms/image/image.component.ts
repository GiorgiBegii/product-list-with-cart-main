import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-image',
  imports: [NgClass],
  templateUrl: './image.component.html',
  styleUrl: './image.component.css'
})
export class ImageComponent {
  @Input() variant: 'card' | 'cart' | 'icon' = 'card';
  @Input() src: string = '';

  
}
