let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");

const getData = async (searchValue) => {
    let data = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchValue}`)
    let jsonData = await data.json();

    document.querySelector(".text").innerHTML = ""

    let div = document.createElement("div");
    div.classList.add("detail");
    div.innerHTML = `
            <h2 class="word">Word : <span>${jsonData[0].word}</span></h2>
            <p class="word">Type : ${jsonData[0].meanings[0].partOfSpeech}</p>            
            <p class="word">Meaning : <span>${jsonData[0].meanings[0].definitions[0].definition}</span></p>
            <p class="word">Example : <span>${jsonData[0].meanings[0].definitions[0].example == undefined ? "Not Found" : jsonData[0].meanings[0].definitions[0].example}</span></p>
            <p class="word">Synonyms : <span>${jsonData[0].meanings[0].synonyms}</span></p>
            <a class="word" href=${jsonData[0].sourceUrls[0]} target="_blank">Read More</a>
    
    `
    document.querySelector(".text").appendChild(div)

    console.log(jsonData);
    console.log(jsonData[0].word);
    console.log(jsonData[0].meanings[0].definitions[0].definition);

}
searchBtn.addEventListener("click", function () {
    let searchValue = searchInput.value;
    if (searchValue == "") {
        alert("First enter word")
    }
    else {
        getData(searchValue)
    }
})

