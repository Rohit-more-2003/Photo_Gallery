const btnEl = document.getElementById("btn");

function fetchImage(){
    const inputValue = document.getElementById("input").value;

    fetch(
        `https://api.unsplash.com/photos?per_page=${inputValue}&page=1&client_id=E0j1AYAuD1c-DsyoqvtVl9rGndjO-kr5fniuorbi_Bo`
    ).then(
        (res) => 
            res.json().then((data) => {
                console.log(data);
            })
        );
}


btnEl.addEventListener("click", fetchImage);