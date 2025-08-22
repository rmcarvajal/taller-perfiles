const profileName = prompt("What's your name?")

let age = Number(prompt("How old are you?"))
// ^ la variable de edad es un let porque es un valor que puede ser cambiado

const occ = prompt("What do you do for a living?")

age = Number(prompt("Confirm age"))
// ^ aqui se reasigna la edad

const hobbies = []
for(let i = 0; i < 3; i++){
    const hobby = prompt(`Add hobby #${i+1}:`);
    hobbies.push(hobby)
}

if (isNaN(age) || age < 18) {
    alert("You have inserted an invalid age or age under 18, please try again.")
     throw new Error ("Invalid age, please try again.")
} else {
    createProfile(profileName, age, occ)
}

function createProfile(profileName, age, occ){
    if(profileName === " "){
        alert("No name detected.")
    }
    else{
        return console.log("Hello " + profileName + ", your age is " + age + " and your occupation is " + occ)
    }
}

