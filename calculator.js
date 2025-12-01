const display=document.getElementById("display");
function sayHi(input){
    display.value+=input;
}

function Welcome(){
    display.value="";
}

function sayHello(){
    try{
        display.value=eval(display.value);
    }
    catch(error){
        display.value="Error";
    }
}