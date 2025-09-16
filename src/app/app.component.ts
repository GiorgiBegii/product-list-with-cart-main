import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from './shared/molecules/button/button.component';
import { TextComponent } from './shared/atoms/text/text.component';
import { CardComponent } from './shared/organisms/card/card.component';
import { ProductsComponent } from './shared/templates/products/products.component';

@Component({
  selector: 'app-root',
  imports: [ProductsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'product-list-with-cart-main';
}
