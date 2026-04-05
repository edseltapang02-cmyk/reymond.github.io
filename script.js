document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const submitBtn = document.getElementById('submitBtn');
    const messageSection = document.getElementById('messageSection');
    const confessionMessage = document.getElementById('confessionMessage');

    // --- CHOOSE ONE OPTION BELOW FOR YOUR MESSAGES ---
    const confessionTexts = [
        "tanginaa mooo.",
        "pakyuuuuuu kkaa.",

    ];
    let currentConfessionIndex = -1; // Use -1 for random selection

    submitBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            let selectedConfession;
            if (currentConfessionIndex === -1) { // Random selection
                const randomIndex = Math.floor(Math.random() * confessionTexts.length);
                selectedConfession = confessionTexts[randomIndex];
            } else { // Cycle selection (if you uncomment Option 2)
                selectedConfession = confessionTexts[currentConfessionIndex];
                currentConfessionIndex = (currentConfessionIndex + 1) % confessionTexts.length;
            }

            const fullMessage = `Hey ${name}, ${selectedConfession}`;

            // Reset and hide message before starting animation
            confessionMessage.textContent = '';
            confessionMessage.style.opacity = '0';
            messageSection.style.display = 'block'; // Make sure it's block for opacity to work

            let i = 0; // Index for characters
            const typingInterval = setInterval(() => {
                if (i < fullMessage.length) {
                    confessionMessage.textContent += fullMessage.charAt(i);
                    i++;
                } else {
                    clearInterval(typingInterval); // Stop typing
                    confessionMessage.style.opacity = '1'; // Fade in the complete message
                }
            }, 50); // Speed of typing (milliseconds per character)
        } else {
            alert("Please enter your name!");
        }
    });

    // Initially hide the message section
    messageSection.style.display = 'none';
});