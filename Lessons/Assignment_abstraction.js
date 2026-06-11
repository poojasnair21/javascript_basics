class Student
{
    #name
    #marks
    getDetails()
    {
        console.log(this.#name)
        console.log(this.#marks)
    }
    getmarks()
    {
        return this.#marks
    }
    setDetails(name,marks)
    {
        this.#name=name
        this.#marks=marks
    }
    calculateGrade()
    {
let a=this.getmarks()
console.log(a)
if(a>=90)
{
   console.log("A") 
}
else if(a>= 75 && a<90)
{
    console.log("B") 
}
else if(a>= 50)
{
    console.log("C") 
}
else
{
    console.log("Fail")
}
    }
}
const stud=new Student()
stud.setDetails("pooja",80)
stud.getDetails()
stud.calculateGrade()