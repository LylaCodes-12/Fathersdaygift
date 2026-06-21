const toggles = document.querySelectorAll('.letter-toggle');

toggles.forEach(toggle => {

    toggle.addEventListener('click', () => {

        const content =
        toggle.nextElementSibling;

        content.classList.toggle('active');

    });

});