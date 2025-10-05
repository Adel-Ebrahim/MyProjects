console.log("Hello World");
//------------------------------------------------- calculate the average of an array---------------------------------------------    
// let arr=[10,20,30,40,50];
// sum=0;
// for(let i=0;i<arr.length;i++){
//     sum+=arr[i];
// }
// console.log(sum/arr.length);

// day sunday=0 , monday=1 , tuesday=2 , wednesday=3 , thursday=4 , friday=5 , saturday=6
// month january=0 , february=1 , march=2 , april=3 , may=4 , june=5 , july=6 , august=7 , september=8 , october=9 , november=10 , december=11
function getstring(data){
    let today=new Date(data);
    let day=today.getDay();
    let month=today.getMonth();
    let date=today.getDate();
    let year=today.getFullYear();
    let dayName=["الاحد","الاثنين","الثلاثاء","الاربعاء","الخميس","الجمعة","السبت"];
    let monthName=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
    return " اليوم " +dayName[day]+" "+ date+" من "+monthName[month]+" لعام "+year;
}
console.log(getstring("9-20-2025"));
