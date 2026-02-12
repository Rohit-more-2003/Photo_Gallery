const btnEl = document.getElementById("btn");
const errorMessageEl = document.getElementById("errorMessage");

async function fetchImage(){
    const inputValue = document.getElementById("input").value;
    const accessKey = "SObzvByzdxwYTIpnpMxEPQQCfHaLFAjTHk5MrLPy2Sw"

    if(inputValue > 10 || inputValue < 1){
        errorMessageEl.style.display = "block";
        errorMessageEl.innerText = "Number should be between 0 and 11.";
        return;
    }

    try {
        await fetch(
            `https://api.unsplash.com/photos?per_page=${inputValue}&page=${Math.round(Math.random() * 1000)}&client_id=${accessKey}`
        ).then(
            (res)=>res.json()
            .then((data)=> {
                console.log(data);
            })
        );

        errorMessageEl.style.display = "None";
    } 
    catch (error) {
        errorMessageEl.innerText = "An error happened, try again later";
    }
}

btnEl.addEventListener("click", fetchImage)
