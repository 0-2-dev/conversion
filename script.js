//Values
const valIn = document.getElementById("input-val")
const valOut = document.getElementById("output-val")
const calcBar = document.getElementById("calc")

//Buttons
const convertBtn = document.getElementById("convert-btn")
const toggleBtn = document.getElementById("toggle")

//Radio
const lenRadio = document.getElementById("len");
const volRadio = document.getElementById("vol");
const masRadio = document.getElementById("mas");

//Units
const inUnit = document.getElementById("in-unit")
const outUnit = document.getElementById("out-unit")

//Objects
const conversions = [
    {name: "Length", desc: "(Meter/Feet)", mUnit: "m", eUnit: "ft", factor: 3.281, unitEl: lenRadio},
    {name: "Volume", desc: "(Liter/Gallon)", mUnit: "l", eUnit: "gal", factor: 0.264, unitEl: volRadio},
    {name: "Mass", desc: "(Kilogram/Pound)", mUnit: "kg", eUnit: "lb", factor: 2.205, unitEl: masRadio}
]

//arrays
const toggleText = ["Metric to Imperial", "Imperial to Metric"]

//Modes
let mToggle = 0

//Variables
let inputValue = 0
let histInput
let histOutput
let histType
let histInputUnit
let histOutputUnit

//functions
function updateUnits() {
    for (let i = 0; i < conversions.length; i++){
        if (conversions[i].unitEl.checked){
            if (mToggle === 0) {
            inUnit.textContent = conversions[i].mUnit
            outUnit.textContent = conversions[i].eUnit
            } else if (mToggle === 1) {
            inUnit.textContent = conversions[i].eUnit
            outUnit.textContent = conversions[i].mUnit        
            }
        }
    }
}

function convert(num){
        for (let i = 0; i < conversions.length; i++) {
            let convertedNum
            if (conversions[i].unitEl.checked){
                if (mToggle === 0) {
                convertedNum = (num * conversions[i].factor).toFixed(2)
            histInputUnit = conversions[i].mUnit
            histOutputUnit = conversions[i].eUnit
                } else if (mToggle === 1){
                convertedNum = (num / conversions[i].factor).toFixed(2)
            histInputUnit = conversions[i].eUnit
            histOutputUnit = conversions[i].mUnit
            }
            valOut.innerHTML = convertedNum
            histInput = num
            histOutput = convertedNum 
            histType = conversions[i].name
        }
}
}

function renderHist(){
            calcBar.innerHTML = `<div class = "conv-card">
                                    <h2><span id="highlight"> ${toggleText[mToggle]} | ${histType}</span></h2>
                                    <p>${histInput}${histInputUnit} is ${histOutput}${histOutputUnit}</p>
                                  </div>`
                                  +
                                  calcBar.innerHTML
}

//Listeners
toggleBtn.addEventListener("click", function(){
    if (mToggle === 0) {
    toggleBtn.innerText = toggleText[1]
    mToggle = 1
    updateUnits()
    convert(inputValue)
    } else if (mToggle === 1) {
    toggleBtn.innerText = toggleText[0]
    mToggle = 0 
    updateUnits()
    convert(inputValue)
    }
})

for (let i = 0; i < conversions.length; i++){
conversions[i].unitEl.addEventListener("change", function(){
    updateUnits()
    convert(inputValue)
})
}

convertBtn.addEventListener("click", function(){
    inputValue =  valIn.value
    convert(inputValue)
    renderHist()
}
)

/*
convertBtn.addEventListener("click", function(){
    inputValue =  unitIn.value
    convert(inputValue)
}
)
*/

/*
function convert(num) {
    calcBar.innerHTML = ""
        for (let i = 0; i < conversions.length; i++) {

            let convToEmp = (num * conversions[i].factor).toFixed(3)
            let convToMet = (num / conversions[i].factor).toFixed(3)

            calcBar.innerHTML += `<div class = "conv-card">
                                    <h2>${conversions[i].name} ${conversions[i].desc}</h2>
                                    <p>
                                        ${num} ${conversions[i].mUnit} = ${convToEmp} ${conversions[i].eUnit} |
                                        ${num} ${conversions[i].eUnit} = ${convToMet} ${conversions[i].mUnit}
                                    </p>
                                  </div>`
        }
}

convertBtn.addEventListener("click", function(){
    if (unitIn.value !== null){
    inputValue =  unitIn.value
    convert(inputValue)
    }
})
*/
