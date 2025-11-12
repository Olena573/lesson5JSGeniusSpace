/*
--1--
1) написати об*єкт студента який буде виводити ім*я, спеціальнісь, середній
бал і кількість пропущених занять
2) написати метод який буде виводити цю інформацію
3) написати три варіанти студентів
4) прикріпити знначення за допомогою call apply bind

*/
let student {
    name: "Unknown",
    specialty: "Unknown",
    averageGrade: 0,
    lessonsSkipped: 0,
    info: function (){
        console.log("Name is: " + ${ this.name });
        console.log("Specialty is: " + ${ this.specialty });
        console.log("Average grade is: " + ${ this.averageGrade });
        console.log("This student skipped " + ${ this.lessonsSkipped } + " lessons");
    }
}

let student1 {
    name: "Gillermo",
    specialty: "Frontend developer",
    averageGrade: 80,
    lessonsSkipped: 0,
}

let student2{
    name: "Faith",
    specialty: "C# programmer",
    averageGrade: 95,
    lessonsSkipped: 3,
}

let student3{
    name: "Viktor",
    specialty: "Code cleaner",
    averageGrade: 90,
    lessonsSkipped: 2,
}

student.info.bind(student1)();
user.info.call(student2);
user.info.apply(student3);

/*
--2--
Написати дві кнопки і закріпити на них функції
при натисканні на кнопку html - має видати коротке визначення що це таке
при натисканні на кнопку css - має видати коротке визначення що це таке
*/

function consoleButton(buttonText) {
    console.log(buttonText);
}

 const buttonHTML = {
   buttonText: ["HTML (мова розмітки гіпертексту) — це стандартизована мова, яка використовується для створення структури та контенту вебсторінок"],
};
  
const buttonCSS = {
   buttonText: ["CSS (Cascading Style Sheets) — це мова стилів, що використовується для опису зовнішнього вигляду веб-сторінок, написаних мовами розмітки, як-от HTML."],
};

document.querySelector("#buttonHTML")
    .addEventListener("click", function() {
    consoleButton(buttonHTML.buttonText);
});
;

document.querySelector("#buttonCSS")
    .addEventListener("click", function() {
    consoleButton(buttonHTML.buttonText);
});
;

/*
--3--
Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
функція має повертати назву товару і вартість
перевірити на варіантах:
1) banana 30, 4,5
2) cherry 58, 1,3
3) jrange 89. 3,4

*/

function shop (itemName, itemCost, itemQuantity) {
    console.log("This item is called " + itemName + " and costs " + itemQuantity);

}

let banana {
    itemName: "Banana",
    itemCost: 30,
    itemQuantity: "4,5",
};

let cherry {
    itemName: "Cherry",
    itemCost: 58,
    itemQuantity: "1,3",    
};

let orange {
    itemName: "Orange",
    itemCost: 89,
    itemQuantity: "3,4",
};

shop.call(banana);
shop.call(cherry);
shop.call(orange);