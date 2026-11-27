class Human {
    //properties
    age = 25; // public
    #wt = 80; //private
    ht = 180;
    


    //behaviour

    #walking() {
        console.log("I am Walking ", this.#wt);
    }

    running() {
        console.log("I am running")
    }
}

let obj = new Human();
console.log(obj.age);

obj.running();