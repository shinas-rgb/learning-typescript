"use strict";
const signContact = (employee) => {
    console.log("Signed by " + employee.id + " name: " + employee.name);
};
const person = {
    id: 12,
    score: 540,
    name: "Shinas",
    email: "Shinas@gmail.com"
};
signContact(person);
