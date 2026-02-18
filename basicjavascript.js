

let counter = 0;
function tickUp(){
    counter +=1;
    document.getElementById("counter").textContent = counter;
}

function tickDown(){
    counter -=1;
    document.getElementById("counter").textContent = counter;
}

function runForLoop(){
    
    let result = "";
    
    for (let i=0; i<= counter; i++){
        result+= i+" ";
        document.getElementById("forLoopResult").textContent = result;
    }

}

function showOddNumbers(){
    let result = " ";

    for (let i = 0; i<= counter; i++){
        if(i%2 == 1){
            result += i+" ";
        }
        
    
    }
     document.getElementById("oddNumberResult").textContent = result;
}


function addMultiplesToArray(){
    
    let array =[];
    for(let i = counter; i>5; i--){
        if (i%5 == 0){
            array.push(i);
        }
    }

    console.log(array);

}

function printCarObject(){
    let type = document.getElementById("carType").value;
    let mpg = document.getElementById("carMPG").value;
    let color = document.getElementById("carColor").value;

    let car ={
        cType: type,
        cMpg: mpg,
        cColor: color

    };

    console.log(car);
}

function loadCar(num){
    let car;

    if (num==1){
        car=carObject1;
    
    }

    else if(num==2){
        car = carObject2;
    }

    else if(num==3){
        car=carObject3;
    }

    document.getElementById("carType").value=car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;



}

function changeColor(num){
    let Element = document.getElementById("styleParagraph");

    if(num==1){
        
        Element.style.color = "Red";
    }
    if(num==2){
        
        Element.style.color = "Green";
    }

    if(num==3){
        
        Element.style.color = "Blue";
    }


}
