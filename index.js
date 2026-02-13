const btnEl = document.getElementById("btn");
const errorMessageEl = document.getElementById("errorMessage");
const galleryEl = document.getElementById("gallery")

async function fetchImage(){
    const inputValue = document.getElementById("input").value;
    const accessKey = "SObzvByzdxwYTIpnpMxEPQQCfHaLFAjTHk5MrLPy2Sw"

    if(inputValue > 10 || inputValue < 1){
        errorMessageEl.style.display = "block";
        errorMessageEl.innerText = "Number should be between 0 and 11.";
        return;
    }

    imgs = "";

    try {
        btnEl.style.display = "None";

        const loading = `<img src="Spinner.svg"/>`;

        galleryEl.innerHTML = loading;

        await fetch(
            `https://api.unsplash.com/photos?per_page=${inputValue}&page=${Math.round(Math.random() * 1000)}&client_id=${accessKey}`
        ).then(
            (res)=>res.json()
            .then((data)=> {
                if(data){
                    data.forEach((pic)=>{
                        imgs += `<img src=${pic.urls.small} alt="image"/>`;

                        galleryEl.style.display = "block";
                        galleryEl.innerHTML = imgs;

                        btnEl.style.display = "block";

                        errorMessageEl.style.display = "None";
                    })
                }
            })
        );
    } 
    catch (error) {
        errorMessageEl.style.display = "block";
        errorMessageEl.innerText = "An error happened, try again later";
        btnEl.style.display = "block";
        galleryEl.style.display = "None";
    }
}

btnEl.addEventListener("click", fetchImage);
