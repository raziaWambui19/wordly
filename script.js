const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
 
//DOM Elements
const form = document.getElementById('form');
const input = document.getElementById('guess');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');

//Event Listener for form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const word = input.value.trim();
    fetchWord(word);
});

//fetch function
async function fetchWord(word) {
    clearUI();

    if (!word) {
        showError('Please enter a word.');
        return;
    }

    try {
        const response = await fetch(`${API_URL}${word}`);

        if (!response.ok) {
            throw new Error('Word not found. Please try another word.');
        }

        const data = await response.json();
        displayWord(data[0]);

        input.value = '';
    } catch (error) {
        showError(error.message);
    }
}

//Display Function
function displayWord(data) {
    const card = document.createElement('div');
    card.classList.add('result');

    const word = data.word;
    const phonetic = data.phonetics[0]?.text || '';
    const audio = data.phonetics?.find(p => p.audio)?.audio;

    const meanings = data.meanings?.[0];
    if (!meanings) {
        showError('No definitions found for this word.');
        return;
    }
    const definition = meanings?.definitions?.[0]?.definition;
    const example = meanings?.definitions?.[0]?.example || 'No example available.';
    const synonyms = meanings?.definitions?.[0]?.synonyms || [];

    card.innerHTML = `
        <h2>${word} </h2>
        <p><em>${phonetic}</em></p>
        <p><strong>Definition:</strong> ${definition}</p>
        <p><strong>Example:</strong> ${example}</p>
        <p><strong>Synonyms:</strong> ${synonyms.join(', ') || 'None available.'}</p>
    `;

    // Audio button
    if (audio) {
        const audioBtn = document.createElement('button');
        audioBtn.textContent = 'Play Pronunciation';
        audioBtn.classList.add('audio-btn');

        audioBtn.addEventListener('click', () => {
            new Audio(audio).play();
        });

        card.appendChild(audioBtn);
    }

    resultDiv.appendChild(card);
}

//Error Handling
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

//Clear UI
function clearUI() {
   errorDiv.textContent = '';
   errorDiv.classList.add('hidden');
   resultDiv.innerHTML = '';
}

