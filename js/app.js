const list = document.querySelector("#list");
const minMaxText = document.querySelector("#minMaxText")
const weather = {
    city: "Birjand",
    temp: 25,
    condition: "cloud",
    humidity: 30,
    min: 10,
    max: 20
};

const allowKeys = ["min", "max"];

const renderCurrent = (label, value) => {
    const li = document.createElement("li");
    const hr = document.createElement("hr");
    li.textContent = `${label} : ${value}`;
    list.classList.add("list");
    list.append(li);
    minMaxText.append(li);
};

const renderWeather = (e) => {
    list.innerHTML = "";
    for (const [key, value] of Object.entries(e)) {
        if (!allowKeys.includes(key)) continue;
        renderCurrent(key, value);
    }
};

renderWeather(weather);

const handler = {
    set(target, key, value) {
        target[key] = value;
        renderWeather(proxyWeather);
        return true;
    }
};

const proxyWeather = new Proxy(weather, handler);

document.querySelector("#btn").addEventListener("click", () => {
    proxyWeather.temp++
})