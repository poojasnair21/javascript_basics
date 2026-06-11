let myarray=[{
    mark:12,
    age:50
},
{
    name:"pooja",
    mark:12,
    age:50
}]
console.log(myarray)
console.log(myarray[0].age)
console.log(myarray[1].name)

let fruits=["apple","mango","kiwi"]
console.log(fruits[1])
fruits.push("ppaya")
console.log(fruits)
fruits.pop()
console.log(fruits)
// splice(startIndex, deleteCount)
fruits.splice(1,1)
console.log(fruits)
fruits.push("ppaya")
console.log(fruits)
fruits.splice(1,2)
console.log(fruits)
console.log(fruits.includes("apple"))
console.log(fruits.includes("kiwi"))