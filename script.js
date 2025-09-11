function playSound(e) {
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`)
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`)
    if (!audio) return;     // stop the function from running if wrong key pressed that has not assigned an audio
    audio.currentTime = 0;
    audio.play();
    key.classList.add('playing');
}

function removeTransition(e){
    if (e.propertyName !== 'transform') return;         // skip if its not a transform
    this.classList.remove('playing')
}

const keys = document.querySelectorAll(".key")

document.addEventListener('keydown', playSound);
keys.forEach(key => key.addEventListener('transitionend', removeTransition))