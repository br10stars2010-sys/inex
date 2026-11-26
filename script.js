const ToggleButton = document.getElementById('theme-toggle');
  
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    ToggleButton.textContent = 'Включить светлую тему' ;
}

ToggleButton.addEventListener('click', function() {
    
    document.body.classList.toggle('dark-theme');

    if (document.bidy.classList.contains('dark-theme')) {
    ToggleButton.textContent = 'Включить светлую тему' ;
    localStorage.setItem('theme', 'dark')
    } else {
    ToggleButton.textContent = 'Включить темную тему'
    localStorage.setItem('theme', 'light');
}})

const messageArea = document.getElementById('message')
const counterDisplay = document.getElementById('char-counter')

const maxChars = 200;

messageArea.addEventListener('input', function() {

    const currentLength = messageArea.value.length;
    const charsLeft = maxChars - currentLength

    counterDisplay.textContent = `Осталось символов:${charsLeft}`;
    if (charsLeft <= 20) {
        counterDisplay.style.color = '#e74c3c';
    } else {
        counterDisplay.style.color = '#7f8c8d'
    }

    if (currentLength > maxChars) {
        messageArea.value = messageArea.value.substring(0,maxChars);
        counterDisplay.textContent = 'Осталось символов: 0';
    }
});
