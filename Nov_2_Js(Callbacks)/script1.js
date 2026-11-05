function printDetails(getStudentID){
    let id =  getStudentID("asd");
    //fetch details from db
    setTimeout(() =>{
        console.log("details");
    },1000);
}

function getStudentID(name){
    return 1;
}