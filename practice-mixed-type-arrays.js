/*
Task 1: Create the Profile. Write code to create a profile array containing the
required elements. Fill the array with data for one fictional user profile. Remember
to include all the elements (user name, age, subscription status, user’s location,
user’s hobbies).
*/

let profile = ["Audrey", 41, "Active", {city:"New York"}, ["Stiching","Drawing"]];

/*
Task 2: Access and Log Profile Details. Use console.log() to access and display
the following:
● The user’s name.
● The second hobby from the hobbies array.
*/
console.log(profile[0], profile[4][1]);

/*
Task 3: Modify the Profile. Make the following updates:
● Update the user’s age to a new value.
● Add a new hobby to the hobbies array.
*/
profile[1] = 56;
profile[4][2] = "Reading";

//Task 4: Display the Updated Profile.
console.log(profile);