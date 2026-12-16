import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Actualiza solo el rol o campos específicos sin borrar el resto de `user`
            // updateUser: (partialUser) =>
            //     set((state) => ({
            //         user: state.user ? { ...state.user, ...partialUser } : partialUser,
            //     })),

            // // Útil si cambias el rol desde un <select>
            // setRole: (role) =>
            //     set((state) => ({
            //         user: state.user ? { ...state.user, role } : { name: "Invitado", role },
            //     })),
            // }),

export const useAuthStore = create (
    persist(
        (set) => ({
            user:null,
            login: (userData) => set({ user: userData }),
            updateUser: (newData) =>  
                    set((state) => ({ user: { ...state.user, ...newData } })),
            logout: () => set({ user: null }),    
            
        }),
        {name: 'auth-storage'}
    )
);

export const useUIStore = create((set) => ({
    validateData: false, // el usuario ya se ha logueado al sistema
    setValidateData: () => set((state) => ({ validateData: !state.validateData })),

    visible: false, // estado para mostrar determinadas pestañas del sistema a un tipo de usuario
    setVisibility: ()=>set((state) => ({visible: !state.visible})),

    countCreate: false, // estado para verificar que el usuario ya ha creado su cuenta
    setCountCreate: ()=>set((state) => ({countCreate: !state.countCreate})),

    estPassword: '', //
    setEstPasswd: (newPassword) => set({ estPassword: newPassword }),

    categoryFood: '',
    setCategoryFood: (newCategory) => set({ categoryFood: newCategory })
    
}));

export const useOrders = create ((set) => ({
    // estado para validar que un usuario ha pulsado el boton de 'realizar pedido'
    success: false, // estado para verificar que el usuario ya ha creado su cuenta
    setVisibleToggleOrder: ()=>set((state) => ({success: !state.success})),
    setHiddenToggleOrder: ()=>set((state) => ({success: !state.success}))
}));



export const useOrder = create((set) => ({
    pedidos: [],

    compras: [],

    setCompras: (compras) => set({ compras }),

    modalPedido: false,

    comidaSeleccionada: null,

    seleccionarComida: (comida) =>
        set({
        comidaSeleccionada: comida,
        modalPedido: true,
    }),

    agregar: (producto) =>   set((state)=>{
        const nuevoPedidos = [];
        let encontrado = false;
        console.log(producto)
        for (let i = 0; i < state.pedidos.length; i++) {
            const item = state.pedidos[i];
            if (item.id === producto.id) {
                const cantidadActual = item.cantidad ? item.cantidad : 1;
                nuevoPedidos[nuevoPedidos.length] = {...item, cantidad: cantidadActual + 1,};
                encontrado = true;
            } else {
                nuevoPedidos[nuevoPedidos.length] = item;
            }
        }
        if (!encontrado) {
            const cantidadInicial = producto.cantidad ? producto.cantidad : 1;
            nuevoPedidos[nuevoPedidos.length] = { ...producto, cantidad: cantidadInicial,};
        }
        return {
            pedidos: nuevoPedidos,
            modalPedido: true,
        };
    }),        
    
    actualizarCantidad: (index, cantidad) =>
    set((state) => ({
        pedidos: state.pedidos.map((p, i) =>i === index ? { ...p, cantidad } : p),
    })),
    
    eliminar: (index) => set((state)=>({ pedidos: state.pedidos.filter((_, i) => i !== index) })),

    abrirModal: () => set({ modalPedido: true }),

    cerrarModal: () => set({ modalPedido: false }),

    limpiarPedidos: () => set({ pedidos: [] }),

}))