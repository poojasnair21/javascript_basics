//deposit is a private function so we using it all over the class but not able to see the private function
class AtmMAchine
{
    balance=1000
    constructor(amount)
    {
        this.amount=amount;
    }
    #deposit()//private function
    {
       return this.balance+this.amount;
    }
    getbalance()
    {
      let total=this.#deposit();
        console.log(total)
    }
    addbalance()
    {
        let amt=100+this.#deposit()
        console.log(amt)
    }
}
const atm=new AtmMAchine(500)

atm.getbalance()
atm.addbalance()