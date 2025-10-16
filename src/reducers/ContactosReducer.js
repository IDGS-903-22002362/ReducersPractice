export const ContactosReducer = (state,action) => {
    // toda accion tiene un tipo, para lo cual agregamos un switch-case 
    // para determinar el tipo de accion
    switch(action.type){
        case "add":
            return [...state, action.payload]
        default :
        return state;
        case "delete":
            return state.filter((actual) => actual.id !== action.payload)
    }
}