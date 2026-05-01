interface userInterface {
  id: number;
  name: string;
  age?: number;
  greet(message: string): void;
};

const user: userInterface = {
  id: 23,
  name: "Shinas",
  age: 20,
  greet(message) {
    console.log(message)
  }
}

if (!user.age) {
  console.log("No age")
} else {
  console.log(user.name)
}

user.greet("Hi")
