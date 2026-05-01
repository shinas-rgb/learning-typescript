
interface partnerInterface {
  id: number;
  score: number;
}

interface userInterface {
  name: string;
  email: string;
}

type Employee = partnerInterface & userInterface

const signContact = (employee: Employee) => {
  console.log("Signed by " + employee.id + " name: " + employee.name)
}

const person: Employee = {
  id: 12,
  score: 540,
  name: "Shinas",
  email: "Shinas@gmail.com"
}

signContact(person)
