 class Restaurant
 {
#food_item 
#price
prepareFood(food_item,price) 
{
    this.#food_item=food_item
    this.#price=price
}
deliverFood()
{
console.log(this.#food_item)
console.log(this.#price)
}
 }   
 const res=new Restaurant()
 res.prepareFood("sandwitch",190)
 res.deliverFood()