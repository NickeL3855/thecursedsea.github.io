async function takeJson(){

    const requestUrl = "data.json";
    const request = new Request(requestUrl);
    const response = await fetch(request);
    const memberObj = response.json();

    populateMembers(memberObj);

}

function populateMembers(memberObj){

    const low = memberObj.youth;

    console.log(low);

}

takeJson();