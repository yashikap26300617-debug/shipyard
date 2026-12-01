import React from 'react'

export type Product = {
 
    name : string;
    id : number;
    price: number;
    category : string;
    inStock: boolean;
} 

export const products : Product[]=[
    {
        name: "laptop",
        id:12345,
        price:50000,
        category: "Electronic",
        inStock : true,
    },
    {   name: "book",
        id:123456,
        price:500,
        category: "paper",
        inStock : true,

    }

];

export function getProduct(id:number): Product | undefined {
    return products.find(product => product.id ===id)
}