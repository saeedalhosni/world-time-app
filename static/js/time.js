let currentTimeInterval;
let tzData = {};
let countryMap = {};

async function loadTimezones() {
    tzData = await (await fetch("/static/data/timezones.json")).json();
    countryMap = await (await fetch("/static/data/countries.json")).json();

    let continents = Object.keys(tzData);
    let contSel = document.getElementById("continent");

    contSel.innerHTML = '<option disabled selected>اختر القارة</option>';

    continents.forEach(cont => {
        let o = document.createElement("option");
        o.value = cont;
        o.textContent = cont;
        contSel.appendChild(o);
    });

    loadCountries();
}

function loadCountries() {
    let cont = document.getElementById("continent").value;
    let cities = tzData[cont].Cities;
    let countries = [...new Set(cities.map(city => countryMap[city] || "غير معروف"))];

    let countrySel = document.getElementById("country");
    countrySel.innerHTML = '<option disabled selected>اختر الدولة</option>';

    countries.forEach(country => {
        let o = document.createElement("option");
        o.value = country;
        o.textContent = country;
        countrySel.appendChild(o);
    });

    loadCities();
}

function loadCities() {
    let cont = document.getElementById("continent").value;
    let selectedCountry = document.getElementById("country").value;
    let cities = tzData[cont].Cities.filter(city => (countryMap[city] || "غير معروف") === selectedCountry);

    let citySel = document.getElementById("city");
    citySel.innerHTML = '<option disabled selected>اختر المدينة</option>';

    cities.forEach(city => {
        let o = document.createElement("option");
        o.value = city;
        o.textContent = city.replace("_", " ");
        citySel.appendChild(o);
    });
}

async function getTime() {
    let cont = document.getElementById("continent").value;
    let city = document.getElementById("city").value;

    let tz = `${cont}/${city}`;
    let display = document.getElementById("timeDisplay");
    display.textContent = `⏳ جاري جلب الوقت لـ ${city.replace("_"," ")}...`;

    try {
        let res = await fetch(`https://worldtimeapi.org/api/timezone/${tz}`);
        let data = await res.json();

        if (data.datetime) {

            // أوقف أي عداد قديم
            clearInterval(currentTimeInterval);

            // احصل على الوقت
            let timeString = data.datetime.split("T")[1].split(".")[0]; 
            let [hour, minute, second] = timeString.split(":").map(Number);

            function updateClock() {
                second++;
                if (second === 60) { second = 0; minute++; }
                if (minute === 60) { minute = 0; hour++; }
                if (hour === 24) { hour = 0; }

                let formattedTime =
                    `${String(hour).padStart(2,"0")}:${String(minute).padStart(2,"0")}:${String(second).padStart(2,"0")}`;

                display.textContent = `⏰ الوقت في ${city.replace("_"," ")}: ${formattedTime}`;
            }

            updateClock();
            currentTimeInterval = setInterval(updateClock, 1000);
        } else {
            display.textContent = "❌ لا يمكن جلب الوقت حالياً.";
        }

    } catch (e) {
        display.textContent = "❌ خطأ بالاتصال — جرّب مرة أخرى.";
    }
}


document.getElementById("continent").onchange = loadCountries;
document.getElementById("country").onchange = loadCities;

// 🌙 وضع داكن
document.getElementById("darkMode").onchange = () => {
    document.body.classList.toggle("dark");
};

// 🚀 تحميل أولي
loadTimezones();
