"use strict"


function  generateRandomNumbers(min, max, count){
    let randomNumbers = new Array();
    for(let i=0; i<=count-1; i++){
        randomNumbers[i] = Math.floor(Math.random() * (max - min+1)) + min;
    }
    return randomNumbers;
} 


function countMatches(userNumbers, randomNumbers){  
    let licznik = 0;

    for(let i=0; i<=6; i++){
        for(let j=0; j<=6; j++){
            if(randomNumbers[i] === userNumbers[j]){
                licznik++;
            }
        }
    }
    return licznik;
} 


function onFormReset(){
    for(let i=0; i<=6;i++){
        randomNumbers[i]="";
        document.getElementById("resultTable").textContent = "";
        document.getElementById("wylosowaneLiczby").textContent = "";
    }
}


export {generateRandomNumbers, countMatches, onFormReset}