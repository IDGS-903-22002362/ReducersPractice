import React, { useState } from 'react'
import { v4 as uuid } from 'uuid';

const Formulario = ({ dispatch }) => {

  //Agregamos un state para almacenar los datos
  const[data, setData] = useState({nombre: "", numero:""});

  //Desestructuramos los datos
  const {nombre, numero} = data;

  //Método para manejar el evento onChange de los input
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  //Definimos el objeto acción para Add
  const actionAdd = {
    type: "add",
    payload: {
      id: uuid(),
      nombre,
      numero
    }
  }

  //Método para el evento click de agregar
  const handleAdd = () => {
    dispatch(actionAdd);
  }

  return (
    <div className='container'>
        <label className='mx-1 d-grid gap-2'>
            Nombre: {" "}
            <input
              onChange={handleChange}
              name='nombre'
              value={nombre}
              type='text'
              className='form-control'
              autoComplete='off'/>
        </label>
        <label className='mx-1 d-grid gap-2'>
            Número: {" "}
            <input 
              onChange={handleChange}
              name='numero'
              value={numero}
              type='text'
              className='form-control'
              autoComplete='off'/>
        </label>
        <div className='mx-1 d-grid gap-2'>
            <button onClick={handleAdd} className='btn btn-info mt-2'>Agregar</button>
        </div>
    </div>
  )
}

export default Formulario