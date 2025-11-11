const peoples = [
    { name: "Yahya", age: 21, city: "Shanghai"},
    { name: "Mizan", age: 31, city: "Arta"},
    { name: "Bachar", age: 26, city: "Djibouti"},
]
console.log("Properties and values of each person:")
for(const people of peoples) {
    for(const key in people) {
        console.log(`${key} : ${people[key]}`);
    }
    console.log("---");;

    //  for(const key in people) 
    //  console.log(peoples[key]
}