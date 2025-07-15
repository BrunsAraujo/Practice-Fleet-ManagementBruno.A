let userProfile = ["aliceProst", 33, true, {city:"Olathe"}, [`Fishing`,`Bowling`]];//TASK1
let userNameAndSecondHobby = [userProfile[0], userProfile[4][1]];//TASK 2
console.log(userNameAndSecondHobby);//TASK2
console.log(userProfile);//TASK 2
userProfile[1] = 34//TASK 3
userProfile[4][userProfile[4].length] = `Axe Trow`;//TASK 3
let updatedUserProfile = userProfile;//TASK 4
console.log(updatedUserProfile);//TASK 4


