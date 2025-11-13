document.addEventListener('DOMContentLoaded', () => {
    const options = document.querySelectorAll('.options button');
    const resultBtn = document.getElementById('result-btn');
    const recommendationsSection = document.getElementById('recommendations');

    let selectedOption = null;

    options.forEach(option => {
        option.addEventListener('click', () => {
            // Remove 'selected' class from all options
            options.forEach(opt => opt.classList.remove('selected'));

            // Add 'selected' class to the clicked option
            option.classList.add('selected');
            selectedOption = option.dataset.choice;

            // Enable the result button
            resultBtn.disabled = false;
        });
    });

    resultBtn.addEventListener('click', () => {
        if (selectedOption) {
            // Scroll to the recommendations section
            recommendationsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
