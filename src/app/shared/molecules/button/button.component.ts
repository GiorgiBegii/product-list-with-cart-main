import { NgClass, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ImageComponent } from '../../atoms/image/image.component';
import { TextComponent } from '../../atoms/text/text.component';

@Component({
  selector: 'app-button',
  imports: [NgClass, NgIf, ImageComponent, TextComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() variant: 'addToCart' | 'secondary' | 'outline' | 'danger' = 'addToCart';
  @Input() icon?: string;
}
