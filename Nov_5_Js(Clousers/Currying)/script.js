function counter(){
    let count = 0;
    function increment(){
        count++;
        console.log(count);
    }
    return {increment};
}

const a = counter();
a.increment();
a.increment();