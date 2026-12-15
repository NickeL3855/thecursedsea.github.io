async function playersData(){

    const requestURL = "https://discord.com/api/guilds/1261065904939073536/widget.json";
    const request = new Request(requestURL);
    const response = await fetch(request);
    const data = await response.json();

    populatePlayers(data);

}

function populatePlayers(dataObj){

    const membersOnline = document.getElementById("membersOnline");
    membersOnline.textContent = `Участников в сети: ${dataObj.presence_count - 4}`;

    const onlineP1 = document.getElementById("playersOnline1");
    const onlineP2 = document.getElementById("playersOnline2");
    const onlineP3 = document.getElementById("playersOnline3");

    let num = 1;

    for (const member of dataObj.members){

        switch (member.username){

            case ("MEE6"):
            case ("Gusic"):
            case ("JuniperBot"):
            case ("Streamcord"):
                console.log("Hello World!");
                break;

            default:
                const playerCard = document.createElement("div");
                playerCard.className = "player";
                const playerName = document.createElement("h4");
                const avatarka = document.createElement("img");
                const userInfo = document.createElement("div");
                const activity = document.createElement("h4");

                userInfo.className = "userInfo";
                avatarka.src = member.avatar_url;
                avatarka.className = "playerAvatar";
                playerName.textContent = member.username;

                if (member.status === "online" && member.game?.name === "Sea of Thieves"){

                    activity.textContent = "Играет в Sea of Thieves";
                    activity.style.color = "darkgreen";
                    
                } else if (member.status === "idle"){
                    

			        playerCard.style.background = "OldLace";
			        playerCard.style.borderColor = "Slategray";
			        playerName.style.color = "Slategray";
			        avatarka.style.borderColor = "Slategray";
			        playerCard.style.boxShadow = "5px 10px Slategray";

		        }

                userInfo.appendChild(avatarka);
                userInfo.appendChild(activity);
                userInfo.appendChild(playerName);

                playerCard.appendChild(userInfo);



                if (num === 1){
                    onlineP1.appendChild(playerCard);
                }
                else if (num === 2){
                    onlineP2.appendChild(playerCard);
                }
                else if (num === 3){
                    onlineP3.appendChild(playerCard);
                    num = 0;
                }

                num += 1;

        }

        }



}

playersData();




let taskWhat = ["Собрать много фейерверков и выстрелить ими в любой корабль", "Прокачка Златодержцев", "Прокачка Ордена Душ", "Прокачка Торгового Союза", "Прокачка Сокровищ Афины", "Прокачка Костей Жнеца", "Прокачка Братства Охотников", "Прохождение ивентов", "Штурм сервера", "Выполнение достижений", "Помощь новичкам"];
let taskWhere = ["Берега Изобилия", "Дикие Земли", "Древние Острова", "Дьявольская Глотка", "Где угодно", "Где угодно", "Где угодно", "Где угодно", "Где угодно"];
let taskCrewSize = ["Шлюп", "Бригантина", "Галеон"];
let taskNote = ["Питатся только бананами/кокосами", "Только на спущенных парусах", "Без микрофонов", "Питатся только мясом/рыбой", "Принимать любой бой", "Только абордажем", "Без пушек", "Без мушкетона", "Без дальнострела", "Без сабли", "Без пистоля", "Без ножиков", "Без гарпуна (ручного)", "Без гарпуна (корабельного)", "Без духовой трубки", "Без двойной пистоли", "Быть всё время пьяным", "Использовать только холодное оружие (сабля/ножики)", "Без карты на корабле", "Питатся только фруктами", "Любую бочку которую видишь — тащи на корабль", "Без закупки на форпосте", "Плавать только на шлюпке", "Руль крутить можно только вправо (влево — только для того, чтобы вернуть его в изначальное положение)", "Руль крутить можно только влево (вправо — только для того, чтобы вернуть его в изначальное положение)", "Можно починить всего 10 дырок"];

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