// Function with its lexical scope formed a closure

// When a function remember and use its variable from the place where it is created, even after that place finish executing form closure.


function outer () {
    let count =0;
    function inner(){
        console.log(count++); // This inner function form closure
    }
    return inner;
}

const counter = outer();
counter();
counter();