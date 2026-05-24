import os
import re

def fix_everything():
    # Buscamos dónde están realmente las carpetas base
    base_dir = '.'
    
    # Contenido de Lenis (Scroll mantequilla)
    lenis_script = """
/* SCROLL MANTEQUILLA */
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

    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if file.endswith('.html'):
                path = os.path.join(root, file)
                
                # Ajuste dinámico de rutas
                depth = path.count(os.sep) - 1
                prefix = "../" * depth if depth > 0 else ""
                
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Corregir rutas CSS/JS
                content = re.sub(r'(href|src)=["\'](css|js|components)/', rf'\1="{prefix}\2/', content)
                
                # Añadir CSS faltantes
                if 'animations.css' not in content:
                    links = f'\n    <link rel="stylesheet" href="{prefix}css/animations.css">\n    <link rel="stylesheet" href="{prefix}css/components.css">'
                    content = content.replace('</head>', f'{links}\n</head>')
                
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(content)
                    
            elif file == 'app.js':
                with open(os.path.join(root, file), 'a', encoding='utf-8') as f:
                    f.write(lenis_script)

fix_everything()
print("¡Listo! Rutas corregidas, CSS vinculado y scroll tipo mantequilla aplicado.")