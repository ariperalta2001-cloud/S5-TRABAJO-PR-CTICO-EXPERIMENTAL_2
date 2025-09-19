Creación del proyecto React  
Abre tu terminal en la carpeta donde deseas guardar tu aplicación y ejecuta el siguiente comando. Esto generará una nueva carpeta llamada `formulario-react` con toda la estructura inicial de una app React lista para usar:

npx create-react-app formulario-react

Acceder al proyecto  
Una vez que se haya creado el proyecto, entra en su directorio para comenzar a trabajar:

cd formulario-react

Instalación de Bootstrap  
Para aplicar estilos fácilmente, instala Bootstrap usando npm. Esto agregará los archivos necesarios al proyecto:

npm install bootstrap

Ejecutar y desarrollar  
Con todo listo, puedes iniciar el entorno de desarrollo y ver tu aplicación en el navegador. Ejecuta este comando dentro de la carpeta del proyecto:

npm start

Esto abrirá automáticamente la app en `http://localhost:3000`, y se actualizará en tiempo real cada vez que guardes cambios.

Importar estilos de Bootstrap  
Para que los estilos de Bootstrap se apliquen correctamente, abre el archivo `src/index.js` y añade esta línea al inicio:

import 'bootstrap/dist/css/bootstrap.min.css';
