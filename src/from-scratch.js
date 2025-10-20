const coolGreeting = (person) => {
  return person.isCool ? `What is UP ${person.name.toUpperCase()}? How you been doin\'?`:`Greetings ${person.name}, how have you been lately?`
};

const haveBirthday = (person) => {
  person.age++;
};

const becomeSecretAgent = (person,spyHandle) => {
  person.spyHandle = spyHandle;
  delete person.name;
};

const carMaker = (name,maker,year) => {
  const car ={
    name:name,
    maker :maker,
    year:year,
    needsOilChange:false
  }
 return car;
};

const weAreNotFriends = (person) => {
  return person.friends.pop();

};

const listHobbies = (person) => {
  let hobbies = person.hobbies;
  for(const index in hobbies){
    console.log(`${person.name} likes ${hobbies[index]}.`);
  }
};

const getNextOpponent = (team) => {
  if (team.matches[0]){
    return team.matches[0].teamName;
  }else{
    return null;
  }
};

const listAllKeys = (obj) => {
  return Object.keys(obj);
};

const listAllValues = (obj) => {
   return Object.values(obj);
};

const convertToMatrix = (arr) => {
  let newArr = [];
  if (arr[0]){
    newArr.push(Object.keys(arr[0]));
    for(let i =0;i<arr.length;i++){
      newArr.push(Object.values(arr[i]));
    }
    return newArr;
  }else{
    return newArr;
  }
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
