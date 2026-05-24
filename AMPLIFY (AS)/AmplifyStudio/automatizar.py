import os
import re

# Rutas de los componentes
navbar_path = 'components/navbar.html'
footer_path = 'components/footer.html'

def get_content(path):
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            return f.read()
    return ""

def procesar_archivos():
    navbar_html = get_content(navbar_path)
    footer_html = get_content(footer_path)

    for root, dirs, files in os.walk('.'):
        for file in files:
            if file.endswith('.html'):
                file_path = os.path.join(root, file)
                
                # Determinar profundidad para corregir rutas relativas
                # Si estamos en la raíz (index.html), profundidad es 0. En 'pages/', es 1.
                depth = file_path.count(os.sep) - 1
                prefix = "../" * depth if depth > 0 else ""

                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()

                # 1. Corregir rutas de CSS y JS
                # Busca href="css/..." y src="js/..." y les antepone el prefijo
                content = re.sub(r'(href|src)=["\'](css|js|components)/', rf'\1="{prefix}\2/', content)

                # 2. Inyectar Navbar y Footer
                content = content.replace('<div id="navbar-placeholder"></div>', navbar_html)
                content = content.replace('<div id="footer-placeholder"></div>', footer_html)

                # 3. Asegurar que CSS extra esté vinculado
                css_extras = f'''
    <link rel="stylesheet" href="{prefix}css/animations.css">
    <link rel="stylesheet" href="{prefix}css/components.css">'''
                if 'css/components.css' not in content:
                    content = content.replace('<link rel="stylesheet" href="{prefix}css/layout.css">', 
                                              '<link rel="stylesheet" href="{prefix}css/layout.css">' + css_extras)

                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                print(f"Procesado: {file_path}")

if __name__ == "__main__":
    procesar_archivos()
    print("¡Automatización completada con éxito!")