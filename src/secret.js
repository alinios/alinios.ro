// Key combination: Ctrl + Shift + Z (or customize)
let keysPressed = {
    'Control': false,
    'Shift': false,
    'z': false
};

const piSymbol = document.getElementById('pi-symbol');

document.addEventListener('keydown', (e) => {
    // Track which keys are pressed
    if (e.key === 'Control') keysPressed.Control = true;
    if (e.key === 'Shift') keysPressed.Shift = true;
    if (e.key === 'z' || e.key === 'Z') keysPressed.z = true;
    
    // Check if all three keys are pressed
    if (keysPressed.Control && keysPressed.Shift && keysPressed.z) {
        piSymbol.classList.add('visible');
    }
});

document.addEventListener('keyup', (e) => {
    // Reset when keys released
    if (e.key === 'Control') keysPressed.Control = false;
    if (e.key === 'Shift') keysPressed.Shift = false;
    if (e.key === 'z' || e.key === 'Z') keysPressed.z = false;
    
    // Hide symbol when keys released
    if (!keysPressed.Control || !keysPressed.Shift || !keysPressed.z) {
        piSymbol.classList.remove('visible');
    }
});