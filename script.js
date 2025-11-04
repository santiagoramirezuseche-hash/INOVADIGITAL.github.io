// Navegación entre secciones
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-button');
    const contentSections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase activa de todos los botones
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase activa al botón clickeado
            this.classList.add('active');
            
            // Ocultar todas las secciones
            contentSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Mostrar la sección correspondiente
            const targetSection = document.getElementById(this.getAttribute('data-target'));
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    // Controladores para el reproductor de audio
    const audio = document.getElementById('corporateAudio');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    
    if (playBtn && pauseBtn && stopBtn) {
        playBtn.addEventListener('click', function() {
            audio.play();
        });
        
        pauseBtn.addEventListener('click', function() {
            audio.pause();
        });
        
        stopBtn.addEventListener('click', function() {
            audio.pause();
            audio.currentTime = 0;
        });
    }
});