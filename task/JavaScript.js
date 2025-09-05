// Start Task1
let price = document.getElementById('price');
let Discount = document.getElementById('Discount');
let tax  = document.getElementById('tax');

let button1 = document.getElementById('button1');
let button2 = document.getElementById('button2');
let button3 = document.getElementById('button3');





price,Discount.onmouseout = function get_price_Discount(){
    if(price.value != '' && Discount.value != ''){
        console.log("%cProduct price %c= " , "font-size:20px; text-transform: capitalize; color:wheat;" , "font-size:20px; color:white;" , +price.value , "; \n");
            
        console.log("%cProduct Discount %c= " , "font-size:19px; text-transform: capitalize; color:wheat" , "font-size:20px; color:white;" , +Discount.value , "; \n");
    }
}





button1.onclick = function Discount_value_result() {
    
    if(price.value != '' && Discount.value != ''){
        let result = (+price.value * +Discount.value / 100);

        console.log("%cDiscount_Percentage %c= " , "font-size:20px; text-transform: capitalize; color:#af00db" , "font-size:20px; color:white;" , result , ";");
    }
    else{
        window.alert("you must Write the Product Discount AND Product price");
    }

}




button2.onclick = function  Price_after_discount() {
    
    if(price.value != '' && Discount.value != ''){
        let result2 = (+price.value) - (+price.value * +Discount.value / 100);

        console.log("%cPrice_After_Discount %c= " , "font-size:20px; text-transform: capitalize; color:#af00db" , "font-size:20px; color:white;" , result2 , ";");
    }
    else{
        window.alert("you must Write the Product Price AND Product Discount");
    }

}





button3.onclick = function Price_after_Product_tax() {

    if(price.value != '' && Discount.value != '' && tax.value != ''){
        let result3 = (+price.value) - (+price.value * +Discount.value / 100) + (+tax.value);

        console.log("%cProduct tax %c= " , "font-size:20px; text-transform: capitalize; color:rgb(110, 220, 0)" , "font-size:20px; color:white;" , +tax.value , "; \n");

        console.log("%cPrice_after_Product_tax %c= " , "font-size:20px; text-transform: capitalize; color:chocolate" , "font-size:20px; color:white;" , result3 , ";");

        console.log("%cTotal_Price %c= " , "font-size:20px; text-transform: capitalize; color:red" , "font-size:20px; color:white;" , result3 , ";");

        alert("the operation Succeeded AND cTotal_Price = " + result3);
    }
    else{
        window.alert("you must Write the Product Price AND Discount");
    }

}
// End Task1










// Start Task2
let Student_grade = 95;
let Student_governor = "الإسكندرية";

if(Student_grade < 50){
    console.log("%cروح ذاكر يا فاشل" , "font-size:40px;font-weight: bold; color:red");
}
else if(Student_grade < 70){
    console.log("%cمقبول" , "font-size:40px;font-weight: bold;");
}
else if(Student_grade < 80){
    console.log("%cجيد" , "font-size:40px;font-weight: bold;");
}
else if(Student_grade < 90){
    console.log("%cجيد جدا" , "font-size:40px;font-weight: bold;");
}
else if(Student_grade <= 100){
    console.log("%cممتاز ألف مبروك انت نجحت" , "font-size:40px;font-weight: bold; color:rgba(0, 194, 0, 1)");
}





switch(Student_governor){
    case "الإسكندرية": console.log("%cStudent's grade after the discount Alexandria = " , "font-size:25px;font-weight: bold; color:burlywood" , (Student_grade-0) , "%");
    break;

    case "القاهرة": console.log("Student's grade after the discount Cairo = " , (Student_grade-10) , "%");
    break;

    case "أسوان": console.log("Student's grade after the discount Aswan = " , (Student_grade-25) , "%");
    break;

    default : console.log("Student's grade after the discount Which other province? = " , (Student_grade-20) , "%");
}
// End Task2










// Start Task3
let username = "Mohamed";
let password = 246810;

if(username === "Mohamed"  &&  password === 246810){
    console.log("%cLogin Success" , "font-size:25px;font-weight: bold; color:rgba(0, 194, 0, 1)");
}
else{
    console.log("%cWrong username or password" , "font-size:25px;font-weight: bold; color:red");
}
// End Task3










// Start Task4
let chairs = 100;

console.log("%cfor loop اطبع الأرقام من 1 لـ 100 باستخدام" , "font-size:25px;font-weight: bold;");
for(let i = 1 ; i <= chairs ; i++){
    console.log(i);
}





console.log("%cwhile loop اطبع الأرقام من 1 لـ 100 باستخدام" , "font-size:25px;font-weight: bold;");
let i = 1;
while(i <= chairs){
    console.log(i);
    i++
}





console.log("%cfor loop عايز تعرف مجموع الأرقام من 1 لـ 100: احسبها بالـ" , "font-size:25px;font-weight: bold;");
let sum = 0;
for(let i = 0 ; i <= chairs ; i++){
    sum += i;
}
console.log("%cTotal sum for loop %c= " , "font-size:25px;font-weight: bold; color:red" , "font-size:25px;font-weight: bold; white:" , sum);





console.log("%cwhile loop عايز تعرف مجموع الأرقام من 1 لـ 100: احسبها بالـ" , "font-size:25px;font-weight: bold;");
let sum2 = 0;
let i2 = 0;
while(i <= chairs){
    sum2 += i2;
    i++;
}
console.log("%cTotal sum while loop %c= " , "font-size:25px;font-weight: bold; color:red" , "font-size:25px;font-weight: bold; white:" , sum2);
// End Task4