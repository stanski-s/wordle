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
init();