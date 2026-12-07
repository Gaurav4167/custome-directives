import { Injectable } from '@angular/core';
import { Iproduct } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductDataService {

  constructor() { }

  
  products : Iproduct[] = [
  
  {
    id: "P001",
    pName: "iPhone 15",
    category: "Electronics",
    price: 79999,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600"
  },
  {
    id: "P002",
    pName: "MacBook Laptop",
    category: "Electronics",
    price: 89999,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
  },
  {
    id: "P003",
    pName: "Bluetooth Speaker",
    category: "Electronics",
    price: 2499,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    id: "P004",
    pName: "Men's T-Shirt",
    category: "Fashion",
    price: 799,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: "P005",
    pName: "Denim Jacket",
    category: "Fashion",
    price: 1999,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
  },
  {
    id: "P006",
    pName: "Running Shoes",
    category: "Footwear",
    price: 2999,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: "P007",
    pName: "Women's High Heels",
    category: "Footwear",
    price: 2499,
    isAvailable: false,
    path: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
  },
  {
    id: "P008",
    pName: "Analog Wrist Watch",
    category: "Accessories",
    price: 3499,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: "P009",
    pName: "Leather Handbag",
    category: "Accessories",
    price: 4599,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    id: "P010",
    pName: "Ceramic Coffee Mug",
    category: "Home & Kitchen",
    price: 399,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
  },
  {
    id: "P011",
    pName: "Yoga Mat",
    category: "Sports & Fitness",
    price: 999,
    isAvailable: false,
    path: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600"
  },
  {
    id: "P012",
    pName: "Perfume Bottle",
    category: "Beauty",
    price: 1599,
    isAvailable: true,
    path: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600"
  }
];
  

  fetchProduct() : Iproduct[]{
    return this.products
  }
}
