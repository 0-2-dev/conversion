const unitIn = document.getElementById("unit-in")
const convertBtn = document.getElementById("convert-btn")
const calcBar = document.getElementById("calc")

let inputValue = 0

const conversions = [
    {name: "Length", desc: "(Meter/Feet)", mUnit: "m", eUnit: "ft", factor: 3.281},
    {name: "Volume", desc: "(Liter/Gallon)", mUnit: "l", eUnit: "gal", factor: 0.264},
    {name: "Mass", desc: "(Kilogram/Pound)", mUnit: "kg", eUnit: "lb", factor: 2.205}
]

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


