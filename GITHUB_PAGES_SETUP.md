# Instrucciones para Activar GitHub Pages

## Pasos para Configurar GitHub Pages

1. **Ve a la configuración del repositorio:**
   https://github.com/koaz-12/boletin-notas-v2/settings/pages

2. **En la sección "Build and deployment":**
   - **Source**: Selecciona "GitHub Actions" (en lugar de "Deploy from a branch")
   
3. **Guardar (si hay botón de guardar)**

4. **Volver a Actions:**
   - Ve a: https://github.com/koaz-12/boletin-notas-v2/actions
   - Haz clic en "Re-run all jobs" en el workflow que falló
   
   O simplemente haz un pequeño commit para disparar el workflow de nuevo:
   ```bash
   cd "c:\Proyectos\Antigravity\boletin de notas\boletin-notas-v2"
   git commit --allow-empty -m "Trigger Pages deployment"
   git push
   ```

## Verificación

Una vez configurado, el sitio estará disponible en:
**https://koaz-12.github.io/boletin-notas-v2/**

El deploy toma 1-2 minutos la primera vez.

## Nota Importante

Si el problema persiste, verifica que:
- El repositorio es **público** (Pages gratis requiere repo público)
- O tienes **GitHub Pro/Team** si el repo es privado
