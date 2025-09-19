function validarFormulario({ nombre, correo, password }) {
  let erroresTemp = {};

  // 🔹 Validación de nombre
  const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!nombre.trim()) {
    erroresTemp.nombre = "El campo de nombre no puede estar vacío.";
  } else if (!nombreRegex.test(nombre)) {
    erroresTemp.nombre = "El nombre solo puede contener letras y espacios.";
  } else if (nombre.trim().length < 4) {
    erroresTemp.nombre = "El nombre debe tener al menos 4 caracteres.";
  }

  // 🔹 Validación de correo
  const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correo.trim()) {
    erroresTemp.correo = "El campo de correo no puede estar vacío.";
  } else if (!correoRegex.test(correo)) {
    erroresTemp.correo = "Introduce un correo electrónico válido.";
  }

  // 🔹 Validación de contraseña
  if (!password.trim()) {
    erroresTemp.password = "La contraseña no puede estar vacía.";
  } else if (password.length < 8) {
    erroresTemp.password = "La contraseña debe tener al menos 8 caracteres.";
  }

  return erroresTemp;
}

export { validarFormulario };
