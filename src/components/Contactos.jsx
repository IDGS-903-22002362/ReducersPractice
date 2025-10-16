import React, { useEffect, useReducer, useState } from 'react'
import TablaContactos from './TablaContactos'
import Formulario from './Formulario'
import { ContactosReducer } from '../reducers/ContactosReducer'

/*const contactos = [
        {
            id: "c1",
            nombre: "Raúl",
            numero: "4778903453"
        },
        {
            id: "c2",
            nombre: "Gerardo",
            numero: "4778903453"
        },
        {
            id: "c3",
            nombre: "Sandra",
            numero: "4777896523"
        }
    ]*/

//Función init para inicializar el localstorage
const init = () => {
    const contactos = localStorage.getItem("contactos")

    return contactos ? JSON.parse(contactos) : [];
}

const Contactos = () => {

    //Creamos el reducer pasandole el Reducer y un estado inicial
    //const [state, dispatch] = useReducer(ContactosReducer, contactos);
    const [state, dispatch] = useReducer(ContactosReducer, [], init);

    //Estado para determinar si el formulario es visible o no
    const [formView, setFormView] = useState(false);

    useEffect(() => {
        //Actualizamos el localstorage
        localStorage.setItem("contactos", JSON.stringify(state));
    }, [state])

  return (
    <div className='container mt-3'>
        <button
            onClick={() => setFormView(!formView)}
            className='btn btn-success'>
            {!formView? "+ Agregar Contacto" : "- Cerrar Formulario"}
        </button>
        {formView && <Formulario dispatch={dispatch}/>}
        <TablaContactos contactos={state} dispatch={dispatch}/>
    </div>
  )
}

export default Contactos