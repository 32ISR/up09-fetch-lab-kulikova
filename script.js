const BASE_URL ="https://strapi.kitek-pg.ru";
const API_URL = `${BASE_URL}/api/music-library-kas?populate=*`;
const API_TOKEN = "d53ec446b4dde872307fb5077e8fca54c24f4429ac4d3e6e2333f796d6c8c07b9691b28587389a7d6565f1816aa999e571f3c0381d0abd5b75566c1c4f8618ad2972ae0e89c075e337c76e44cae4e78dfe148260cb7bd41a0c9570c86ddbfbc01e4662a74954246cb5ac7d06674d9e47ff2dc22a507887f473f136b9166ed586";
const statusEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")

function createCard(item) {
    return `<article class="card">
                <img
                    class="card__image"
                    src="${BASE_URL}${item.cover.url}"
                    alt="Название" />
                <div class="card__body">
                    <h2 class="card__title">${item.title}</h2>
                    <p class="card__text">${item.artist}</p>
                    <div class="card__footer">
                        <span class="card__price">${(item.durationSec/60).toFixed(2)}</span>
                        <span class="card__bpm">bpm: ${item.bpm}</span>
                        <span class="badge badge--yes">${item.genre}</span>
                    </div>
                    <div class="card__belfot">
                        <span class="card__date">${item.releaseDate}</span>
                    </div>
                </div>
            </article>`
}

async function loadMusicLibrary() {
    try {
        statusEl.textContent = 'Загрузка...'

        const res = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`
            }
        })
        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }
        const data = await res.json();
        console.log(data)

        cardsEl.innerHTML = data.data.map(createCard).join('')
        statusEl.textContent = ""
    } catch (error) {
        console.error(error)
        statusEl.textContent = `Не удалось загрузить данные ${error.message}`
        statusEl.classList.add('status--error')
    }
    
}
loadMusicLibrary()