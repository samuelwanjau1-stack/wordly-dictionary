
const form = document.getElementById("searchForm");
const wordInput = document.getElementById("wordInput");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop page refresh

    const word = wordInput.value.trim();

    if (word === "") {
        resultsDiv.innerHTML = "<p class='error'>Please enter a word.</p>";
        return;
    }

    fetchWordData(word);
});

function fetchWordData(word) {
    resultsDiv.innerHTML = "<p>Loading...</p>";

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Word not found");
            }
            return response.json();
        })
        .then(data => {
            displayResults(data);
        })
        .catch(error => {
            resultsDiv.innerHTML = `<p class="error">${error.message}</p>`;
        });
}
function displayResults(data) {
    const entry = data[0];
    const meaning = entry.meanings[0];
    const definition = meaning.definitions[0];

    let audioHTML = "<p><strong>Pronunciation:</strong> Not available</p>";

    if (entry.phonetics && entry.phonetics.length > 0) {
        for (let phonetic of entry.phonetics) {
            if (phonetic.audio) {
                audioHTML = `
                    <p><strong>Pronunciation:</strong></p>
                    <audio controls>
                        <source src="${phonetic.audio}" type="audio/mpeg">
                        Your browser does not support audio playback.
                    </audio>
                `;
                break;
            }
        }
    }

    let synonymsText = "No synonyms available.";
    if (definition.synonyms && definition.synonyms.length > 0) {
        synonymsText = definition.synonyms.join(", ");
    }

    resultsDiv.innerHTML = `
        <p class="word">${entry.word}</p>
        <p class="part-of-speech">${meaning.partOfSpeech}</p>
        <p><strong>Definition:</strong> ${definition.definition}</p>
        <p><strong>Example:</strong> ${definition.example || "No example available."}</p>
        <p><strong>Synonyms:</strong> ${synonymsText}</p>
        ${audioHTML}
    `;
}
