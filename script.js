// Kerala Food Database
const foodDB = {
    breakfast: [
        { name: "Appam with Vegetable Stew", type: "veg", cals: 300 },
        { name: "Puttu with Kadala Curry", type: "veg", cals: 350 },
        { name: "Idli (3) with Sambar", type: "veg", cals: 250 },
        { name: "Dosa (2) with Chutney", type: "veg", cals: 300 },
        { name: "Oats Upma with Veggies", type: "veg", cals: 250 },
        { name: "Wheat Dosa (2) with Chutney", type: "veg", cals: 280 },
        { name: "Idiyappam with Egg Roast", type: "non-veg", cals: 350 }
    ],
    lunch: [
        { name: "Red Rice (1 cup), Fish Curry, Thoran", type: "non-veg", cals: 500 },
        { name: "Rice, Sambar, Avial, Curd", type: "veg", cals: 450 },
        { name: "Rice, Pulissery, Cabbage Thoran", type: "veg", cals: 400 },
        { name: "Rice, Chicken Curry (Homestyle), Salad", type: "non-veg", cals: 550 },
        { name: "Rice, Dal Curry, Mezhukkupuratti", type: "veg", cals: 420 }
    ],
    dinner: [
        { name: "Chapati (2) with Dal Curry", type: "veg", cals: 300 },
        { name: "Wheat Dosa (2) with Tomato Chutney", type: "veg", cals: 280 },
        { name: "Grilled Fish/Chicken with Salad", type: "non-veg", cals: 350 },
        { name: "Chapati (2) with Vegetable Kurma", type: "veg", cals: 320 },
        { name: "Kanji (Rice Porridge) with Payar", type: "veg", cals: 300 }
    ],
    snack: [
        { name: "Green Tea + 2 Mari Biscuits", type: "veg", cals: 100 },
        { name: "Fruit Salad (No Sugar)", type: "veg", cals: 120 },
        { name: "Buttermilk (Sambharam)", type: "veg", cals: 60 },
        { name: "Boiled Egg (2)", type: "non-veg", cals: 140 },
        { name: "Nuts (Almonds/Walnuts - Handful)", type: "veg", cals: 150 }
    ]
};

document.getElementById('dietForm').addEventListener('submit', function (e) {
    e.preventDefault();
    generatePlan();
});

document.getElementById('regenerateBtn').addEventListener('click', function () {
    generatePlan();
});

function generatePlan() {
    // 1. Get Inputs
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const weight = parseInt(document.getElementById('weight').value);
    const height = parseInt(document.getElementById('height').value);
    const activityInfo = parseFloat(document.getElementById('activity').value);
    const goalDeficit = parseInt(document.getElementById('goal').value);
    const preference = document.getElementById('preference').value;

    // 2. Calculate BMR (Mifflin-St Jeor)
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // 3. Calculate TDEE & Target
    const tdee = bmr * activityInfo;
    const targetCalories = Math.round(tdee - goalDeficit);

    // Minimum safety net
    const finalCalories = Math.max(targetCalories, 1200);

    // 4. Calculate Water
    const waterIntake = (weight * 0.033).toFixed(1);

    // 5. Update UI Stats
    document.getElementById('caloriesValue').textContent = `${finalCalories} kcal`;
    document.getElementById('waterValue').textContent = `${waterIntake} L`;

    // 6. Generate Weekly Plan
    renderWeek(finalCalories, preference);

    // 7. Show Result
    document.getElementById('resultSection').classList.remove('hidden');
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
}

function renderWeek(calories, preference) {
    const container = document.getElementById('weeklyPlan');
    container.innerHTML = ''; // Clear previous

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    days.forEach(day => {
        const dayPlan = createDayPlan(calories, preference);

        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        dayCard.innerHTML = `
            <div class="day-header">${day}</div>
            <div class="meal-row">
                <span class="meal-label">Breakfast</span>
                <span class="meal-content">${dayPlan.breakfast.name}</span>
            </div>
            <div class="meal-row">
                <span class="meal-label">Lunch</span>
                <span class="meal-content">${dayPlan.lunch.name}</span>
            </div>
            <div class="meal-row">
                <span class="meal-label">Snack</span>
                <span class="meal-content">${dayPlan.snack.name}</span>
            </div>
            <div class="meal-row">
                <span class="meal-label">Dinner</span>
                <span class="meal-content">${dayPlan.dinner.name}</span>
            </div>
        `;
        container.appendChild(dayCard);
    });
}

function createDayPlan(targetCalories, preference) {
    // Basic distribution: Br(25%), Lu(35%), Sn(10%), Di(30%) - approx

    const getFood = (category) => {
        let options = foodDB[category];
        if (preference === 'veg') {
            options = options.filter(f => f.type === 'veg');
        }
        // If non-veg, we include everything (veg & non-veg options mixed) or strictly non-veg? 
        // Usually non-veg dieters eat veg food too. keeping all options for non-veg.

        const random = options[Math.floor(Math.random() * options.length)];
        return random;
    };

    return {
        breakfast: getFood('breakfast'),
        lunch: getFood('lunch'),
        snack: getFood('snack'),
        dinner: getFood('dinner')
    };
}
