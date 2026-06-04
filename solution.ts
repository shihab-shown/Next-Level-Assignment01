type X = string | number | boolean;
const formatValue = (value: X): X => {
  if (typeof value === 'string') {
    return value.toUpperCase();
  } else if (typeof value === 'number') {
    return value * 10;
  }
  return !value;
}

const getLength = (value: string | any[]): number => {
  if (typeof value === 'string') {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

type T = {
  title: string;
  rating: number;
};

const filterByRating = (items: T[]): T[] => {
  return items.filter(item => item.rating > 4);
};

type user = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (users: user[]): user[] => {
  return users.filter(user => user.isActive);
};

interface Book {
  title : string;
  author : string;
  publishedYear : number;
  isAvailable : boolean;
}

const printBookDetails = (book: Book) => {
  console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes' : 'No'}`);
}

const getUniqueValues = <T>(array1: T[] , array2: T[]): T[] => {
  const arr: T[] = [];
  array1.forEach(element => {
    if (!arr.includes(element)) {
      arr.push(element);
    }
  });
  array2.forEach(element => {
    if (!arr.includes(element)) {
      arr.push(element);
    }
  });
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  return arr;
}
type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (product: Product[]): number => {
  let r: number = 0;
  let total: number = 0;
  product.map((item) => {
    r = item.price * item.quantity;
    if (item.discount) {
      r -= (r * item.discount) / 100;
    }
    total += r;
  });
  return total;
}
