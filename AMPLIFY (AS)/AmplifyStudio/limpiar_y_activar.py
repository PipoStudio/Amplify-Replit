import os
import re

def limpiar_y_activar():
    # 1. Definir Lenis (Mantequilla real)
    lenis_code = """
/* SCROLL MANTEQUILLA ACTIVADO */
const initLenis = () => {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        lerp: 0.1,
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
};
const script = document.createElement('script');
script.src = "https://unpkg.com/@studio-freight/lenis@1.0.33/dist/lenis.min.js";
script.onload = initLenis;
document.head.appendChild(script);
"""

    for root, dirs, files in os.walk('.'):
        for file in files:
            # Procesar HTML
            if file.endswith('.html'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()

                # Revertir/Limpiar placeholders previos si existen
                content = content.replace('<div id="navbar-placeholder"></div>', '')
                content = content.replace('<div id="footer-placeholder"></div>', '')

                # Añadir 'fade-up' a todas las secciones automáticamente
                # Esto soluciona tu problema de que no se animaban
                content = content.replace('<section class="', '<section class="fade-up ')
                
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
            
            # Procesar JS
            elif file == 'app.js':
                with open(os.path.join(root, file), 'a', encoding='utf-8') as f:
                    f.write(lenis_code)

    print("¡Listo! Clases 'fade-up' inyectadas y Lenis activado.")

limpiar_y_activar()