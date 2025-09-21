export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  quantity: number;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Pizza",
    price: 30,
    image: "https://tse2.mm.bing.net/th/id/OIP.hpEKXkSCd4PntL1h6xsO7AHaGo?pid=Api&P=0&h=180",
    description: "Delicious cheese pizza",
    quantity: 1,
  },
  {
    id: 2,
    name: "Hamburger",
    price: 15,
    image: "https://tse3.mm.bing.net/th/id/OIP.wEWZ8F5fMOb8abO3pmoQ1wHaFE?pid=Api&P=0&h=180",
    description: "Juicy beef burger",
    quantity: 1,
  },
  {
    id: 3,
    name: "Bread",
    price: 20,
    image: "https://tse1.mm.bing.net/th/id/OIP.YXUz1h5SaxrfL336OmhtIQHaHa?pid=Api&P=0&h=180",
    description: "Freshly baked bread",
    quantity: 1,
  },
  {
    id: 4,
    name: "Cake",
    price: 10,
    image: "https://tse1.mm.bing.net/th/id/OIP.0nlqX3vR0-zHKXDEL02AgAAAAA?pid=Api&P=0&h=180",
    description: "Sweet chocolate cake",
    quantity: 1,
  },
];

export const productsReducer = (state = initialProducts, action: any) => {
  switch (action.type) {
    default:
      return state;
  }
};
