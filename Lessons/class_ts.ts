class Emp
{
     name:string;
     age:number;
     constructor(name:string,age:number)
     {
this.name=name;
this.age=age;
     }
      display()
     {
console.log(this.name)
console.log(this.age)
     }
}
const e=new Emp("pooja",10);
e.display();

