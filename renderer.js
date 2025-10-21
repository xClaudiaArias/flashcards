window.addEventListener("DOMContentLoaded", () => {
    const scanBtn = document.getElementById("scan-btn");
    const addBtn = document.getElementById("add-btn");
    const modal = document.getElementById("modal");
    const closeModal = document.getElementById('close-modal');
    const saveCard = document.getElementById("save-card");
    const flashcardsContainer = document.getElementById("flashcards");
    const termInput = document.getElementById("term");
    const definitionInput = document.getElementById("definition");

    let flashcards = [];

    // open modal
    addBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        termInput.focus()
    })

    // close modal 
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden')
        termInput.value = '';
        definitionInput.value = '';
    })

    // save new card
    saveCard.addEventListener('click', () => {
        const term = termInput.value.trim();
        const definition = definitionInput.value.trim()

        console.log('Saving card: ', { term, definition })

        if (term && definition) {
            const newCard = { term, definition }
            flashcards.push(newCard)
            renderCards();
            modal.classList.add('hidden');
            termInput.value = '';
            definitionInput.value = '';
        } else {
            alert("Please fill in both fields.")
        }
    })

    function renderCards() {
        flashcardsContainer.innerHTML = '';
        flashcards.forEach((card, index) => {
            const cardDiv = document.createElement('div');
            cardDiv.classList.add('flashcard');
            cardDiv.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">${card.term}</div>
                    <div class="card-back">${card.definition}</div>
                </div>
                `;

                cardDiv.addEventListener('click', () => {
                    cardDiv.classList.toggle('flipped')
                })

                flashcardsContainer.appendChild(cardDiv);
        })
    }
})
