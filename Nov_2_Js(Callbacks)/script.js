function doSomething(callback){
    callback();
}

doSomething(() => {
    console.log("Hello World!");
});


function async(callback) {
  setTimeout(callback, 0);
}