"use strict"

import { countMatches, generateRandomNumbers, onFormReset } from "./utilities.js";

const elLiczbaJeden = document.getElementById("liczbaJeden");
const elLiczbaDwa = document.getElementById("liczbaDwa");
const elLiczbaTrzy = document.getElementById("liczbaTrzy");
const elLiczbaCztery = document.getElementById("liczbaCztery");
const elLiczbaPiec = document.getElementById("liczbaPiec");
const elLiczbaSzesc = document.getElementById("liczbaSzesc");
const elLosuj = document.getElementById("losuj");
const elWylosowaneLiczby = document.getElementById("wylosowaneLiczby");
const elResultTable = document.getElementById("resultTable");
const elReset = document.getElementById("reset");
let userNumbers = new Array();
let randomNumbers = generateRandomNumbers(1,49,6);


elLosuj.addEventListener("click", () =>{
    userNumbers[0] = parseInt(elLiczbaJeden.value);
    userNumbers[1] = parseInt(elLiczbaDwa.value);
    userNumbers[2] = parseInt(elLiczbaTrzy.value);
    userNumbers[3] = parseInt(elLiczbaCztery.value);
    userNumbers[4] = parseInt(elLiczbaPiec.value);
    userNumbers[5] = parseInt(elLiczbaSzesc.value);
    elWylosowaneLiczby.textContent = randomNumbers;

    if(countMatches(userNumbers, randomNumbers)-1===0){
        elResultTable.textContent = "Brak trafień!";
    }
    else{
        elResultTable.textContent = countMatches(userNumbers, randomNumbers)-1;
    }
})

elReset.addEventListener("click", () =>{onFormReset})




/*
Testy:
console.log(generateRandomNumbers(1,50,6));
 console.log(generateRandomNumbers(1,50,6));
console.log("User:")
console.log(userNumbers);
console.log(countMatches(userNumbers, randomNumbers));
*/