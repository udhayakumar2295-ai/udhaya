import { Component, OnInit } from '@angular/core';
import { CartserviceService } from '../cartservice/cartservice.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.sass']
})
export class CartComponent implements OnInit {

    cartItems: any[] = [];

  constructor(private cartserviceService: CartserviceService) {}

  ngOnInit() {
    this.cartserviceService.getCartItems().subscribe((items) => {
      this.cartItems = items;
    });
  }
}
