// Add event listener to learn more button
document.querySelector('.learn-more').addEventListener('click', () => {
    document.querySelector('.about-content').style.display = 'block';
    document.querySelector('.learn-more').style.display = 'none';
});

// Add animation to sections
const sections = document.querySelectorAll('section');
sections.forEach((section) => {
    section.classList.add('animate');
});

// Add skill bar animation
const skillBars = document.querySelectorAll('.skill-level');
skillBars.forEach((bar) => {
    bar.style.width = '0%';
    setTimeout(() => {
        bar.style.width = bar.style.width;
    }, 1000);
});

// Add form submission event listener
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent!');
});