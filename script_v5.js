async function playersData(){

    const requestURL = "https://discord.com/api/guilds/1261065904939073536/widget.json";
    const request = new Request(requestURL);
    const response = await fetch(request);
    const data = await response.json();

    populatePlayers(data);

}

function populatePlayers(dataObj) {

    const sotPlayersPart = document.getElementById("sotPlayers");

    sotPlayersPart.innerHTML = "";

    for (const member of dataObj.members) {
        if (member.status === "online" && member.game?.name === "Sea of Thieves") {

            const sotPlayer = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = member.username;

            sotPlayer.appendChild(title);
            sotPlayersPart.appendChild(sotPlayer);
        }
    }
}

playersData();

let taskWhat = ["Прокачка Златодержцев", "Прокачка Ордена Душ", "Прокачка Торгового Союза", "Прокачка Сокровищ Афины", "Прокачка Костей Жнеца", "Прокачка Братства Охотников", "Прохождение ивентов", "Штурм сервера", "Выполнение достижений", "Помощь новичкам"];
let taskWhere = ["Берега Изобилия", "Дикие Земли", "Древние Острова", "Дьявольская Глотка", "Где угодно"];
let taskCrewSize = ["Шлюп", "Бригантина", "Галеон"];
let taskNote = ["Питатся только бананами/кокосами", "Только на спущенных парусах", "Без микрофонов", "Питатся только мясом/рыбой", "Принимать любой бой", "Только абордажем", "Без пушек", "Без мушкетона", "Без дальнострела", "Без сабли", "Без пистоля", "Без ножиков", "Без гарпуна (ручного)", "Без гарпуна (корабельного)", "Без духовой трубки", "Без двойной пистоли", "Быть всё время пьяным", "Использовать только холодное оружие (сабля/ножики)", "Без карты на корабле", "Питатся только фруктами", "Любую бочку которую видишь — тащи на корабль"];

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