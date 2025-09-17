let searchInputEl = document.getElementById('searchInput')
let resultCountriesEl = document.getElementById('resultCountries')
let spinnerEl = document.getElementById('spinner')

function countryPage(eachData) {
    let colContainer = document.createElement('div')
    colContainer.classList.add('col-12', 'col-md-6', 'mb-4')
    resultCountriesEl.appendChild(colContainer)

    let cardContainer = document.createElement('div')
    cardContainer.classList.add('country-card')
    colContainer.appendChild(cardContainer)

    let divEl = document.createElement('div')
    divEl.classList.add('d-flex')
    divEl.style.gap = "12px"
    cardContainer.appendChild(divEl)

    let imageEl = document.createElement('img')
    imageEl.src = eachData.flag
    imageEl.classList.add('country-flag')
    divEl.appendChild(imageEl)

    let divEl2 = document.createElement('div')
    divEl2.classList.add('d-flex', 'flex-column')
    divEl.appendChild(divEl2)

    let titleEl = document.createElement('h1')
    titleEl.textContent = eachData.name;
    titleEl.classList.add('country-name')
    divEl2.appendChild(titleEl)

    let paragrahEl = document.createElement('p')
    paragrahEl.textContent = eachData.population
    paragrahEl.classList.add('country-population', 'mb-0')
    divEl2.appendChild(paragrahEl)
}




function containerPage(results) {
    for (let data of results)
        countryPage(data)
}


spinnerEl.classList.toggle('d-none')
fetch('https://apis.ccbp.in/countries-data')
    .then(response => response.json())
    .then(apiData => {
        spinnerEl.classList.toggle('d-none')
        let countriesData = apiData;
        containerPage(countriesData)

        searchInputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                spinnerEl.classList.remove('d-none')
                resultCountriesEl.textContent = ''
                const query = e.target.value.trim().toLowerCase()
                let filteredArray = countriesData.filter(data => {
                    const countryName = (data.name || '').toLowerCase()
                    return countryName.includes(query)
                })
                // Simulate brief loader frame before rendering
                setTimeout(() => {
                    containerPage(filteredArray)
                    spinnerEl.classList.add('d-none')
                }, 150)
            }
        })
    })