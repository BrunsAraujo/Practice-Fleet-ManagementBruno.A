class Fleetmanagement{
    constructor (type, make, model, year, mileage=0){
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
}

driveDistance(distance){
this.mileage += distance,
console.log(`Driven ${distance} miles. New mileage ${this.mileage}\n`);
}

getDetails(){
    console.log(`This vehicle is a ${this.type}, the make is ${this.make}, the model is ${this.model}, the year ${this.year}, and has a mileage of ${this.mileage}\n`)
}
}

let pickUp = new Fleetmanagement(`pickup`, `ford`, `F-150`, 1999, 215000);
let truck = new Fleetmanagement(`Truck`, `GMC`, `Sierra`, 2024, 897);
let car = new Fleetmanagement(`Sedan`, "Volkwagen", `Passat`, 2023, 560);

pickUp.getDetails();
pickUp.driveDistance(180);
truck.getDetails();
truck.driveDistance(200);
car.getDetails();
car.driveDistance(600);
