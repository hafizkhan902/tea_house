((e)=>{
    let number =prompt("Enter your score here : ");
if(number<50){
    console.log("\nYou are a failed dumb ass");
}
else if (number <49 && number>60){
    console.log("\nYou've got : D ");
}
else if (number >59 && number<70){
    console.log("\nYou've got : C ");
}
else if(number >69 && number<90){
    console.log("\nYou've got : B")
}
else if(number>89 && number <=100){
    console.log("\nYou've got : A");
}
})();