import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-text',
  imports: [NgClass],
  templateUrl: './text.component.html',
  styleUrl: './text.component.css'
})
export class TextComponent {
  @Input() variant: 'templeteTitle' | 'cardTitle' | 'cardSubtitle' | 'price' | 'buttonDark' | 'buttonWhite' = 'cardTitle';
}
