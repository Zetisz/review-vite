import 'bootstrap/dist/css/bootstrap.css'

let data = [];

async function Init() {
  const response = await fetch("http://localhost:3000/games");
  data = await response.json();
  console.log(data)

  Load();
}

function Load() {
  const app = document.getElementById("app");
  for (const d of data) {
    const card = document.createElement("div");
    const cardbody = document.createElement("div");
    const title = document.createElement("h5");
    const rating = document.createElement("p");

    card.classList.add("card");
    card.classList.add("col-sm-3");
    cardbody.classList.add("card-body");
    title.classList.add("card-text");
    rating.classList.add("card-text");

    title.innerHTML = d.name;
    rating.textContent = "⭐️".repeat(Math.round(d.rating))

    if (d.rating >= 4.8) {
      card.style.backgroundColor = "lightgreen";
    }
    else if (d.rating <= 4) {
      card.style.backgroundColor = "lightyellow";
    }

    cardbody.appendChild(title);
    cardbody.appendChild(rating);
    card.appendChild(cardbody);
    app.appendChild(card);
  }
}

Init();