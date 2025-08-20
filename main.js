// Write your JavaScript code here!
var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
    
        // We are going to solve this by breaking the problem into three parts. 
        // Programmers like automating things, we'll populate the HTML drop down options using code, 
        // instead of having to type out all the values. 
        // Create a function that does the some math and gives us the new weight. 
        // Then create a function that responds when the user clicks on the button. 

        // 1. Populate the dropdown element with the data found in the planets array. 
        // The value of each option should be the planet's name. 
        // Use the following built-in methods: 
        // `.forEach` `document.createElement` `document.getElementById` `.appendChild` 


    function calculateWeight(weight, planetName) { 
        // 2. Write the code to return the correct weight 
        const planet = document.getElementById('planet');
        const planetData = planets.find(p => p[0] === planetName);
            return weight * planetData[1];
    } 
    function handleClickEvent(e) {
        // 3. Declare a variable called userWeight and assign the value of the user's weight. 
        const userWeight = parseFloat(document.getElementById('weight').value);
        // Check if the userWeight is a valid number
        if (isNaN(userWeight) || userWeight <= 0) {
            alert("Please enter a valid weight.");
            return;
        }

        // 4. Delcare a variable called planetName and assign the name of the selected planet from the drop down. 
        const planetName = document.getElementById('planet').value;

        // 5. Declare a variable called result and assign the value of the new calculated weight. 
        const result = calculateWeight(userWeight, planetName);

        // 6. Write code to display the message shown in the screenshot. 
        const message = `Your weight on ${planetName} is ${result.toFixed(2)} lbs.`;
        alert(message);

    } 