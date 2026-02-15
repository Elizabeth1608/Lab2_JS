let countries = ["Россия", "США", "Китай"];
let population = [146000000, 331000000, 1412000000];

function show() {
  
    for (let i = 0; i < countries.length; i++) {
        console.log(countries[i] + " - " + population[i]);
    }
    
    console.log("---");
    
    for (let i in countries) {
        console.log(countries[i] + " - " + population[i]);
    }
}

show();