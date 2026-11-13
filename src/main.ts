function fetchData() {
  fetch("https://api.restcountries.com/countries/v5", {
    headers: { Authorization: "Bearer " + import.meta.env.VITE_API_KEY },
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);
    });
}

fetchData();
