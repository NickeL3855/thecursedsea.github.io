let taskWhat = ["Прокачка Златодержцев", "Прокачка Ордена Душ", "Прокачка Торгового Союза", "Прокачка Сокровищ Афины", "Прокачка Костей Жнеца", "Прокачка Братства Охотников", "Прохождение ивентов", "Штурм сервера", "Выполнение достижений", "Помощь новичкам"];
let taskWhere = ["Берега Изобилия", "Дикие Земли", "Древние Острова", "Дьявольская Глотка", "Где угодно"];
let taskCrewSize = ["Шлюп", "Бригантина", "Галеон"];
let taskNote = ["Только с бананами/кокосами", "Только на спущенных парусах", "Без микрофонов", "Питаться только мясом/рыбой", "Принимать любой бой", "Только абордажем", "Без пушек"];

let pWhat = document.getElementById("what");
let pWhere = document.getElementById("where");
let pSize = document.getElementById("size");
let pNote = document.getElementById("note");
let submit = document.getElementById("submit");
function rand(max){

    return Math.floor(Math.random() * max);

}

function randomTask(what, where, size, note){

    let whatResult = what[rand(what.length)];
    let whereResult = where[rand(where.length)];
    let sizeResult = size[rand(size.length)];
    let noteResult = note[rand(note.length)];
    pWhat.textContent = whatResult;
    pWhere.textContent = whereResult;
    pSize.textContent = sizeResult;
    pNote.textContent = noteResult;

}

submit.addEventListener("click", () => {

    randomTask(taskWhat, taskWhere, taskCrewSize, taskNote);

});