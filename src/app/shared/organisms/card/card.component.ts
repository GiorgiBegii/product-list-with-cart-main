import { Component, Input } from '@angular/core';
import { ButtonComponent } from '../../molecules/button/button.component';
import { TextComponent } from '../../atoms/text/text.component';
import { ImageComponent } from '../../atoms/image/image.component';

@Component({
  selector: 'app-card',
  imports: [ButtonComponent, TextComponent, ImageComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() products: any = [];
}
