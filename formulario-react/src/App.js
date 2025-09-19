import React, { useState } from "react";
import "./App.css";
import { validarFormulario } from "./validaciones";

function App() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const erroresTemp = validarFormulario({ nombre, correo, password });
    setErrores(erroresTemp);

    if (Object.keys(erroresTemp).length === 0) {
      setMensajeExito("Formulario válido ✅ Datos enviados correctamente.");
      console.log("Formulario válido ✅", { nombre, correo, password });
    } else {
      setMensajeExito("");
    }
  };

  return (
    <div className="App">
      <h2>Registro de Usuarios</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          {errores.nombre && <small className="error">{errores.nombre}</small>}
        </div>

        <div>
          <label>Correo:</label>

          <input
            type="text"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          {errores.correo && <small className="error">{errores.correo}</small>}
        </div>

        <div>
          <label>Contraseña:</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errores.password && (
            <small className="error">{errores.password}</small>
          )}
        </div>

        <button type="submit">Registrar</button>
      </form>

      {mensajeExito && <p className="exito">{mensajeExito}</p>}
    </div>
  );
}

export default App;
