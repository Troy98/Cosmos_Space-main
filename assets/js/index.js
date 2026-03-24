//--------------------declarations---------------------
let spaceDayDetail = document.querySelector("#apod-date-detail");
let spaceDate = document.querySelector("#todays-date");
let spaceDateInfo = document.querySelector("#apod-date-info");
let dateInputUser = document.querySelector("#input-date");
let dateInput = document.querySelector("#apod-date-input");
let loadButton = document.querySelector("#load-date-btn");
let thisDayBtn = document.querySelector("#today-apod-btn");
let spaceImage = document.querySelector("#apod-image");
let spaceTitle = document.querySelector("#apod-title");
let spaceExplain = document.querySelector("#apod-explanation");
let spaceType = document.querySelector("#apod-media-type");
let spaceCopyRight = document.querySelector("#apod-copyright");
let spaceLoading = document.querySelector("#apod-loading");
let fullScreenBtn = document.querySelector("#view-btn");
let btnOfNav = document.querySelectorAll(".nav-link");
let sections = document.querySelectorAll(".app-section");
let lunchesBtn = document.querySelector("#launches-grid");
let imageQuality;
const key = "MJhDosaSqI2E8eY5SrFCHDDTGVn95QchzjwkL5h6";


//--------------------list of planets---------------------
let planetsList = [];


//-------------------load day photo w aldata bta3tha----------------------
async function loadDayPhoto(mydate = null) {
  spaceLoading.classList.remove("hidden");
  spaceImage.classList.add("hidden");
  let date = new Date();
  let dateFormat = mydate ? mydate : date.toISOString().split("T")[0];
  let longDate = date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const url = new URL(`https://api.nasa.gov/planetary/apod?api_key=${key}`);
  if (mydate) url.searchParams.set("date", dateFormat);

  try {
    const res = await fetch(url);
    const data = await res.json();
    imageQuality = data.hdurl;
    spaceTitle.textContent = data.title;
    spaceExplain.textContent = data.explanation;
    spaceDayDetail.textContent = longDate;
    spaceDate.textContent = longDate;
    spaceDateInfo.textContent = longDate;
    dateInputUser.textContent = dateFormat;
    spaceType.textContent = data.media_type;
    spaceCopyRight.innerHTML = data.copyright ? `&copy; ${data.copyright}` : "&copy; NASA";
    if (data.media_type === "image") {
      spaceImage.src = data.url;
    } else {
      spaceImage.src = "./assets/images/launch-placeholder.png";
    }
    spaceImage.classList.remove("hidden");
    spaceLoading.classList.add("hidden");
  } catch (err) {
    spaceLoading.classList.add("hidden");
    console.error("APOD API error ", err);
  }
}
loadDayPhoto();



//-------------------launches data w alcards ali feha----------------------
async function lunchesPage() {
  try {
    const response = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
    const data = await response.json();
    const launches = data.results;
    if (launches && launches.length > 0) {
      firstLaunch(launches[0]);
      cardsInLunches(launches);
      const count = data.count || launches.length;
      document.querySelector("#launches-count").textContent = `${count} Launches`;
      document.querySelector("#launches-count-mobile").textContent = count;
    }
  } catch (error) {
    console.error("Launch error in api:", error);
  }
}



//-------------------first big card fe allaunch page ----------------------
function firstLaunch(launch) {
  let currentDate = new Date(launch.net);
  let nowDate = new Date().getTime();
  let remainingOfDate = currentDate.getTime() - nowDate;
  let days = Math.floor(remainingOfDate / (1000 * 60 * 60 * 24));
  document.querySelector("#remaining").textContent = days > 0 ? days : 0;
  document.querySelector("#first-launch-name").textContent =launch.name || "Unknown Mission";
  document.querySelector("#first-launch-type").textContent =launch.rocket.configuration.name || "Unknown Rocket";
  document.querySelector("#first-launch-date").textContent =
    currentDate.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) || "TBD";
  document.querySelector("#first-launch-time").textContent =
    currentDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }) + " UTC" || "TBD";
  document.querySelector("#first-launch-location").textContent =launch.pad.location.name || "wrong Location";
  document.querySelector("#first-launch-country").textContent =launch.pad.country.name || "Not available";
  document.querySelector("#first-launch-description").textContent =launch.mission?.description || "No description available.";

  let launchImage = document.querySelector("#first-launch-image");
  if (launch.image.image_url) {
    launchImage.innerHTML = `<img class="w-full h-full object-cover rounded-2xl" src="${launch.image.image_url}" />`;
  } else {
    launchImage.innerHTML = `<div class="flex items-center justify-center h-full bg-slate-800"><i class="fas fa-rocket text-9xl text-slate-700/50"></i></div>`;
  }
}



//-------------------launches cards in bottom----------------------
function cardsInLunches(launches) {
  lunchesBtn.innerHTML = "";
  let box = "";
  box = "";
for (let i = 1; i < launches.length && i < 10; i++) {
  const launch = launches[i];
  const status = launch.status.abbrev;
  box += `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
      <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
        <img 
          src="${launch.image?.image_url || './assets/images/launch-placeholder.png'}"
          class="w-full h-full object-cover"
          onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';"
        />
        <div class="absolute top-3 right-3">
          <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
            ${status}
          </span>
        </div>
      </div>
      <div class="p-5">
        <div class="mb-3">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            ${launch.name || "Unknown Mission"}
          </h4>
          <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i>
            ${launch.launch_service_provider.name || "No Provider with this name"}
          </p>
        </div>
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span class="text-slate-300">
              ${
                launch.net
                  ? new Date(launch.net).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "TBD"
              }
            </span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span class="text-slate-300">
              ${
                launch.net
                  ? new Date(launch.net).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    }) + " UTC"
                  : "TBD"
              }
            </span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span class="text-slate-300">
              ${launch.rocket.configuration.name || "Unknown Rocket"}
            </span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="text-slate-300 line-clamp-1">
              ${launch.pad.location.name || "Unknown Location"}
            </span>
          </div>
        </div>
        <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
          <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
            Details
          </button>
          <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <i class="far fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}
  lunchesBtn.innerHTML = box;
}



//-------------------planets data w aldetails API----------------------
async function planetsLoading() {
  try {
    const res = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
    const data = await res.json();
    planetsList = data.bodies.filter((body) => body.isPlanet);
  } catch (error) {
    console.error("Planets API error:", error);
  }
}



//-------------------planets data w aldetails----------------------
function characteristicsPlanet(planet) {
  const charPlanet = [];
  if (planet.moons?.length) {
    charPlanet.push(`${planet.moons.length} known moons`);
  }
  if (planet.gravity) {
    charPlanet.push(`Surface gravity: ${planet.gravity} m/s²`);
  }
  if (planet.avgTemp) {
    charPlanet.push(`Average temperature: ${planet.avgTemp - 273}°C`);
  }
  const uList = document.querySelector("#planet-facts");
  uList.innerHTML = "";
  for (let i = 0; i < charPlanet.length; i++) {
    const li = document.createElement("li");
    li.className = "flex items-start";
    li.innerHTML = `
      <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
      <span class="text-slate-300">${charPlanet[i]}</span>
    `;
    uList.appendChild(li);
  }
}



//-------------------set planet details----------------------
function setPlanet(planet) {
  const id = planet.englishName.toLowerCase();
  characteristicsPlanet(planet);
  document.querySelector("#planet-detail-name").textContent =planet.englishName;
  document.querySelector("#planet-detail-image").src = `./assets/images/${id}.png`;
  document.querySelector("#planet-detail-description").textContent =planet.description ||`${planet.englishName} is one of the planets in our solar system.`;
  document.querySelector("#planet-distance").textContent = planet.semimajorAxis? `${planet.semimajorAxis.toLocaleString()} km`: "Not available";
  document.querySelector("#planet-radius").textContent = planet.meanRadius? `${planet.meanRadius.toLocaleString()} km`: "Not available";
  document.querySelector("#planet-mass").textContent = planet.mass? `${planet.mass.massValue} × 10 kg`: "Not available";
  document.querySelector("#planet-density").textContent = planet.density? `${planet.density} g/cm`: "Not available";
  document.querySelector("#planet-gravity").textContent = planet.gravity? `${planet.gravity} m/s`: "Not available";
  document.querySelector("#planet-orbital-period").textContent =planet.sideralOrbit ? `${planet.sideralOrbit} days` : "Not available";
  document.querySelector("#planet-rotation").textContent =planet.sideralRotation ? `${planet.sideralRotation} hours` : "Not available";
  document.querySelector("#planet-moons").textContent =planet.moons?.length || 0;
  document.querySelector("#planet-discoverer").textContent =planet.discoveredBy || "Unknown";
  document.querySelector("#planet-discovery-date").textContent =planet.discoveryDate || "Ancient";
  document.querySelector("#planet-body-type").textContent = planet.isPlanet? "Planet": "Other";
  document.querySelector("#planet-perihelion").textContent = planet.perihelion? `${planet.perihelion.toLocaleString()} km`: "Not available";
  document.querySelector("#planet-aphelion").textContent = planet.aphelion? `${planet.aphelion.toLocaleString()} km`: "Not available";
  document.querySelector("#planet-eccentricity").textContent =planet.eccentricity ?? "Not available";
  document.querySelector("#planet-inclination").textContent = planet.inclination? `${planet.inclination}°`: "0°";
  document.querySelector("#planet-axial-tilt").textContent = planet.axialTilt? `${planet.axialTilt}°`: "Not available";
  document.querySelector("#planet-temp").textContent = planet.avgTemp? `${planet.avgTemp - 273}°C`: "Not available";
  document.querySelector("#planet-escape").textContent = planet.escape? `${planet.escape} km/s`: "Not available";
}



//-----------------------events-----------------------
for (let i = 0; i < btnOfNav.length; i++) {
  btnOfNav[i].addEventListener("click", function (e) {
    e.preventDefault();
    const pageToggle = btnOfNav[i].dataset.section;
    if (pageToggle === "launches") {
      lunchesPage();
    } else if (pageToggle === "planets") {
      planetsLoading();
    }
    //sections appearance
    for (let j = 0; j < sections.length; j++) {
      if (sections[j].dataset.section !== pageToggle) {
        sections[j].classList.add("hidden");
      } else {
        sections[j].classList.remove("hidden");
      }
    }
    //box 3alcards sections in navside
    for (let k = 0; k < btnOfNav.length; k++) {
      btnOfNav[k].classList.remove("bg-blue-500/10", "text-blue-400");
    }
    //llactive btn of section 1 in navside
    btnOfNav[i].classList.add("bg-blue-500/10", "text-blue-400");
  });
}



//-------------------date input w albutton----------------------
dateInput.addEventListener("input", () => {
  loadDayPhoto(dateInput.value);
});
loadButton.addEventListener("click", () => {
  loadDayPhoto(dateInput.value);
});
thisDayBtn.addEventListener("click", () => {
  loadDayPhoto();
});



//-------------------planet cards click event bal id bta3o ----------------------
const cards = document.querySelectorAll(".planet-card");
for (let i = 0; i < cards.length; i++) {
  cards[i].addEventListener("click", function () {
    const id = cards[i].dataset.planetId.toLowerCase();
    let planet = null;
    for (let j = 0; j < planetsList.length; j++) {
      if (planetsList[j].englishName.toLowerCase() === id) {
        planet = planetsList[j];
        break;
      }
    }
    setPlanet(planet);
  });
}



//-------------------full screen btn ali 3alimage----------------------
fullScreenBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  window.open(imageQuality, "_blank");
});



//-------------------sidebar toggle llmedia q----------------------
document.querySelector("#sidebar-toggle").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("sidebar-mobile");
});
