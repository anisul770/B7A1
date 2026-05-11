// Problem 1
const filterEvenNumbers = (arr: number[]) => {
  return arr.filter(x => x % 2 === 0);
}

filterEvenNumbers([1, 2, 3, 4, 5, 6]);

// Problem 2
const reverseString = (str: string) => {
  let newStr: string = '';
  for (let i = str.length - 1; i >= 0; i--) {
    newStr += str[i];
  }
  return newStr;
}

reverseString("typescript");

// Problem 3
type StringOrNumber = string | number;

const checkType = (s: StringOrNumber) => {
  return typeof s;
}

checkType('Hello');

// Problem 4
const user = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T, K extends keyof T>(obj: T, key: K) => {
  return obj[key];
}
getProperty(user, "name");

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };

const toggleReadStatus = (b: Book) => {
  return ({ ...b, isRead: true });
}

toggleReadStatus(myBook);

// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name:string,age:number){
    this.name = name;
    this.age = age;
  }
  
};

class Student extends Person{
  grade:string;
  constructor(name:string,age:number,grade:string){
    super(name,age);
    this.grade = grade;
  }

  getDetails(){
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
};

const student = new Student("Alice", 20, "A");
student.getDetails();

// Problem 7
function getIntersection(a:number[],b:number[]){
  const aSet = new Set(a);
  const res:number[] = [];
  for(let i =0;i<b.length;i++){
    if(aSet.has(b[i])) res.push(b[i]);
  };
  return res;
}
getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);

