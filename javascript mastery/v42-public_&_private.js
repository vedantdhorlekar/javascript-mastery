  class BankAccount{
    #balance=0;//# laun hyala private variable banavla jya mule hayala kon baherun kami jast nhi karu shka

    deposit(amount){
        this.#balance+=amount;
        console.log(`deposited ${amount}, new balance is ${this.#balance}`);
        
    }

    withdraw(amount){
        if(amount>this.#balance){
            console.log("insufficient funds");
        }
        else{
            this.#balance-=amount;
            console.log(`withraw ${amount}, new balance is ${this.#balance}`);
            
        }

        
    }

    balance()
            {
                console.log(this.#balance);
                
            }
    }

  const myacc=new BankAccount();
  myacc.deposit(1000);
  myacc.withdraw(500);
  myacc.balance();
  myacc.balance=1000;//hayala baherun access karu shkal nahi karu shkal
myacc.balance();//error



