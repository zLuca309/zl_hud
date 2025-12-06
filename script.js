document.addEventListener('DOMContentLoaded', function() {
    const closeButton = document.getElementById('closeHudSettings');
    const hudSettings = document.querySelector('.hud-settings');
    
    if (closeButton && hudSettings) {
        closeButton.addEventListener('click', function() {
            hudSettings.style.opacity = '0';
            hudSettings.style.transform = 'scale(0.95)';
            
            setTimeout(function() {
                hudSettings.style.display = 'none';
            }, 300);
        });
    }
    
    const checkboxes = document.querySelectorAll('.hud-settings .container .list .box .content .check');
    
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
});

