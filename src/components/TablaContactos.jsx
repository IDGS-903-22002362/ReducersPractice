import React from 'react'

const TablaContactos = ({contactos = [], dispatch}) => {

    //Definimos un método para el evento del botón eliminar
    const handleDelete = (id) => {
        //Definimos el objeto action para delete
        const deleteAction = {
            type: "delete",
            payload: id
        };

        dispatch(deleteAction);
    }


  return (
    <table className='table'>
        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Número</th>
                <th>Acciones</th>
            </tr>
        </thead>
        
        <tbody>
            {
                contactos.map((contacto) => {
                    const finalId = contacto.id.split("-");
                    return (
                       <tr key={contacto.id}>
                            <th>{finalId[0]}</th>
                            <th>{contacto.nombre}</th>
                            <th>{contacto.numero}</th>
                            <th>
                                <button onClick={() => handleDelete(contacto.id)} className='btn btn-danger'>Eliminar</button>
                            </th>
                       </tr> 
                    )
                })
            }
        </tbody>

    </table>
  )
}

export default TablaContactos