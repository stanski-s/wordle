const cells = document.querySelectorAll('.scoreboard-cell');
const loading = document.querySelector('.info-bar');
const ANSWER_LENGTH = 5;

async function init() {
    let currentWord = '';
    let currentRow = 0;

    const response = await fetch('https://words.dev-apis.com/word-of-the-day');
    const responseObj = await response.json();
    const word = responseObj.word.toUpperCase();
    setLoading(false);


    function addLetter(letter) {
        if(currentWord.length < ANSWER_LENGTH) {
            currentWord += letter;
        } else{
            currentWord = currentWord.substring(0, currentWord.length - 1) + letter;
        }

        cells[ currentRow * ANSWER_LENGTH + currentWord.length - 1].innerText = letter;
    }

    function backspace() {
        currentWord = currentWord.substring(0, currentWord.length - 1);
        cells[currentRow * ANSWER_LENGTH + currentWord.length].innerText = '';
    }


    function commit() {
        if(currentWord.length !== ANSWER_LENGTH) {
            return;
        }

        const guessletters = currentWord.split('');
        const wordmap = makemap(word.split(''));

        for(let i = 0; i < ANSWER_LENGTH; i++) {

            if(guessletters[i] === word[i]) {
            cells[currentRow * ANSWER_LENGTH + i].classList.add('correct');
            wordmap[guessletters[i]]--;
            }
        }

        for(let i = 0; i < ANSWER_LENGTH; i++) {
            if(guessletters[i] === word[i]) {
                //do nothing
            } else if(word.includes(guessletters[i]) && wordmap[guessletters[i]] > 0) {
            cells[currentRow * ANSWER_LENGTH + i].classList.add('close');
            wordmap[guessletters[i]]--;
            } else {
                cells[currentRow * ANSWER_LENGTH + i].classList.add('incorrect');
            }
        }

        currentRow++;
        currentWord = '';
    }




    document.addEventListener('keydown', function handleKeyPress(event) {
        const action = event.key;

        if (action === 'Enter') {
            commit();
        } else if (action === 'Backspace') {
            backspace();
        } else if (isletter(action)) {
            addLetter(action.toUpperCase());
        }else {
            //do nothing
        }
    });

}

function isletter(letter) {
    return /^[a-zA-Z]$/.test(letter);
}

function setLoading(isLoading) {
    loading.classList.toggle('show', isLoading);
}

function makemap(array) {
    const obj = {};
    for(let i = 0; i < array.length; i++) {
        const letter = array[i];
        if(obj[letter]) {
            obj[letter]++;
        } else {
            obj[letter] = 1;
        }
    }
    return obj;
}

init();