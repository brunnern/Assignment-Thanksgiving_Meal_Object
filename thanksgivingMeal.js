const thanksgivingMeal = {
    starter : { 
        fruit: "honeydew melon",
        wine: "moscato",
        calories: 180
    },
    entree : {
        meat: "Turkey",
        alt: "Stuffed green peppers",
        vegetables : {
            potatoes: "Creamed mashed potatoes",
            greens: "French beans",
            salad: "Radacchio"
            },
        sides : {
            bread: "garlic bread rolls",
            pasta: "Macaroni and Cheese"
            },
        calories: 450
        },
    dessert : {
        ice_cream: "pumpkin-vanilla",
        cake: "frosted pumpkin pie",
        calories: 300
    },
    total_cost : 25.0,
    senior_discount: .10,
// 1) prettyPrint, return a string composed of the items on the menu
    prettyPrint : function(){
        // Collate the menu here
        // display the content of the starter, the entree and the dessert
        let menuStr = ` Start your meal with ${this.starter.fruit}, a glass of ${this.starter.wine}. Help yourself to ${this.entree.meat} or ${this.entree.alt}, with 
        ${this.entree.vegetables.potatoes}, ${this.entree.vegetables.greens}, and ${this.entree.vegetables.salad}. Have a side! Plenty of ${this.entree.vegetables.bread} and 
        ${this.entree.sides.pasta}. Finish your meal with a sweet - ${this.dessert.ice_cream}, ${this.dessert.cake}`;
        let fullMealClass = document.querySelector(".fullMeal");
        fullMealClass.innerHTML = menuStr;
    },
// 2) totalprice, return the total price of the meal noting that seniors get a 10% discount
    totalPrice(isSenior) {
        // display the total price, given indicator isSenior - true or false
        console.log("isSenior = "+isSenior);
        let priceInfoClass = document.querySelector(".priceInfo");
        if (isSenior == "true") {
            priceInfoClass.innerHTML = `Seniors get a 10% discount, the total cost for your Thanksgiving meal? Seniors: $${this.total_cost-(this.senior_discount*this.total_cost)}`;
        }
        else if (isSenior == "false") {
            priceInfoClass.innerHTML = `Seniors get a 10% discount, the total cost for your Thanksgiving meal? Adults: $${this.total_cost}`;
        }
        else {
            alert("You didn't enter true or false");
        }
    },
// 3) totalCalories, add them all up!
    totalCalories : function() {
        // Add the total calories
        return (this.starter.calories + this.entree.calories + this.dessert.calories)
    },
// 4) caloriesFrom, return the calories only for the indicated part of the meal, starter, entree or dessert
    caloriesFrom: function(indicator) {
        // get the total calories for the indicator
        // 1 - starter, 2 - entree, 3 - dessert
        let item = "";
        let calories = "";
        console.log("indicator = "+indicator);
        if (indicator == "1"){
            item = "starter";
            calories = this.starter.calories;
        }
        else if (indicator == "2"){
            item = "entree";
            calories = this.entree.calories;
        }
        else if (indicator == "3"){
            item = "dessert";
            calories = this.dessert.calories;
        }
        else {
            alert("You didn't enter 1, 2, or 3.")
        }
        console.log("item = "+item);
        console.log("calories = "+calories);
        return (`${item}: ${calories}`);
    }
};

// greeting
let greetingClass = document.querySelector(".greeting");
greetingClass.textContent = "Enjoy Your Thanksgiving This Year!";

// task 1
thanksgivingMeal.prettyPrint();

// task 2
let isSenior = prompt("Are you a senior? (true/false)");
thanksgivingMeal.totalPrice(isSenior);

// task 3 (checking)
console.log("Total Calories = "+thanksgivingMeal.totalCalories());

// task 4
let indicator = prompt("Which total calorie count do you want?\n1 - starter\n2 - entree\n3 - dessert");
let calorieInfoClass = document.querySelector(".calorieInfo");

// display for tasks 3 & 4
calorieInfoClass.innerHTML = `Worried about calories? Total damage is ${thanksgivingMeal.totalCalories()} (${thanksgivingMeal.caloriesFrom(indicator)})`;