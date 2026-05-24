import os

# Contenido de Lenis que solicitaste
lenis_links = '<link rel="stylesheet" href="https://unpkg.com/lenis@1.1.18/dist/lenis.css">'
lenis_scripts = """
    <script src="https://unpkg.com/lenis@1.1.18/dist/lenis.min.js"></script>
    <script>
        const lenis = new Lenis({
            autoRaf: true,
            duration: 1.8,
            lerp: 0.08,
            smoothWheel: true,
        });
    </script>
"""

def inyectar():
    # Leer componentes
    with open('components/navbar.html', 'r', encoding='utf-8') as f: navbar = f.read()
    with open('components/footer.html', 'r', encoding='utf-8') as f: footer = f.read()

    html_files = ['index.html', 'pages/acerca.html', 'pages/concepto.html', 'pages/contacto.html', 'pages/portafolio.html']

    for file_path in html_files:
        if not os.path.exists(file_path): continue
        
        with open(file_path, 'r', encoding='utf-8') as f: content = f.read()

        # 1. Inyectar Navbar y Footer (Reemplaza placeholders)
        content = content.replace('<div id="navbar-placeholder"></div>', navbar)
        content = content.replace('<div id="footer-placeholder"></div>', footer)

        # 2. Inyectar Lenis en Head y Body
        if 'lenis.css' not in content:
            content = content.replace('</head>', f'{lenis_links}\n</head>')
        if 'lenis.min.js' not in content:
            content = content.replace('</body>', f'{lenis_scripts}\n</body>')

        # 3. Inyectar clase fade-up en todas las <section>
        content = content.replace('<section class="', '<section class="fade-up ')

        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Modificado: {file_path}")

inyectar()