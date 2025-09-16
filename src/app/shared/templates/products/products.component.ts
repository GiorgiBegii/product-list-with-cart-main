import { Component } from '@angular/core';
import { TextComponent } from '../../atoms/text/text.component';
import { CardComponent } from '../../organisms/card/card.component';
import { Product } from '../../models/product.model';
import { ProductApiService } from '../../../core/product-api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [TextComponent, CardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  products: Product[] = [];

  constructor(private productService: ProductApiService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      console.log(data)
    });
  }
}
