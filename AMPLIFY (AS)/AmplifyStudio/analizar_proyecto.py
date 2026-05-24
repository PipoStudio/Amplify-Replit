import os

def analizar():
    reporte = "REPORTE DE ESTRUCTURA DEL PROYECTO\n"
    reporte += "="*40 + "\n"
    
    # Lista de archivos esenciales que deben existir
    esenciales = ['index.html', 'css/main.css', 'js/app.js', 'components/navbar.html']
    
    for root, dirs, files in os.walk('.'):
        for file in files:
            ruta_completa = os.path.join(root, file)
            reporte += f"Archivo encontrado: {ruta_completa}\n"
            
    with open('reporte_estructura.txt', 'w', encoding='utf-8') as f:
        f.write(reporte)
        
    print("Análisis completado. Por favor, abre el archivo 'reporte_estructura.txt' y copia aquí el contenido.")

analizar()