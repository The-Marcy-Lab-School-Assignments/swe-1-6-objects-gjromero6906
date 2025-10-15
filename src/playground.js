const { convertToMatrix } = require("./from-scratch");

const users = [
      {
        name: 'Sara',
        age: 30,
        bio: 'What a legend',
      },
      {
        name: 'Bob',
        age: 30,
        bio: "Kind of mean if we're being honest",
      },]
console.log(convertToMatrix(users));