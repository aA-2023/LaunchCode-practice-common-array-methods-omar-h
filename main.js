/* Using Arrays | Lesson 3
Practice: Common Array Methods and
Length
Instructions
You are working as a developer for a local café that needs a system to track
customer orders. The café serves drinks and pastries, and orders are stored in a
2D array, where each row represents a category (drinks or pastries), and each
column represents an order within that category.
Your task is to use the .length property to track the number of items in the
café’s order system dynamically.
Tasks
Task 1: Create the Order System
Create a multi-dimensional array called orders with two rows:
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).
Task 2: Log the number of drinks and number of pastries by using .length on each
row.
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
Task 4: Access Orders Dynamically with Variables
1
 */




// row is category
// columb is order in that category




let menuArray = [
    ["latte", "tea", "espresso"],
    ["donut", "scone", "bagel"]
    ];

// !!! copy pasting items / strings from practice PDF fucked everything up. did not save time... different encoding? find and replace did not fix weird double qoutes copied over. code did now work. retyped everything.



//counting itms in each category
console.log(`Number of drinks: ` + menuArray[0].length);
console.log(`Number of pastries: ` + menuArray[0].length);


// logging combos
console.log(menuArray[0][0],`and` ,menuArray[1][0]);
console.log(menuArray[0][1],`and` ,menuArray[1][2]);
console.log(menuArray[0][2],`and` ,menuArray[1][1]);



// access orders dynamically -  with using variables

/* ??? LC didn't accept my answers - which i verified in the terminal and using GPT...
can't read the rest of the chapters on using arrays, since they are hidden...

        SKIPPING FOR NOW. */
