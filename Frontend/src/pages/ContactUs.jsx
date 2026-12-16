import { IoLocationOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineMail } from "react-icons/md";
import { GoClock } from "react-icons/go";

const ContactUs = () => {
    return (
        <>
            <div className='pt-20 flex justify-center items-center flex-row gap-7 mx-14 min-h-screen'>
                <div className=' bg-amber-300 w-1/4 h-50 px-9 flex justify-center items-center flex-col text-black rounded-lg shadow-xl relative'>
                    <div className=' rounded-full shadow-xl bg-white flex justify-center items-center w-30 h-30 -translate-y-27.5 absolute' >
                        <IoLocationOutline className='text-amber-500 w-25 h-25'/> 
                    </div>
                    <p className='text-center font-sans text-xl font-bold'>Direccion</p>
                    <p className='text-center font-sans text-xl '>Calle Armentia Nº 2212 </p>
                </div>
                <div className=' bg-amber-300 w-1/4 h-50 px-9 flex justify-center items-center flex-col text-black rounded-lg shadow-xl relative'>
                    <div className=' rounded-full shadow-xl bg-white flex justify-center items-center w-30 h-30 -translate-y-27.5 absolute' >
                        <FiPhoneCall className='text-amber-500 w-200 h-20 '/> 
                    </div>
                    <p className='text-center font-sans text-xl font-bold'>Número de Telefono</p>
                    <p className='text-center font-sans text-xl '>16-284-183 </p>
                </div>
                <div className=' bg-amber-300 w-1/4 h-50 px-9 flex justify-center items-center flex-col text-black rounded-lg shadow-xl relative'>
                    <div className=' rounded-full shadow-xl bg-white flex justify-center items-center w-30 h-30 -translate-y-27.5 absolute' >
                        <MdOutlineMail  className='text-amber-500 w-25 h-25 '/> 
                    </div>
                    <p className='text-center font-sans text-xl font-bold'>Email</p>
                    <p className='text-center font-sans text-xl '>restaurante@email.com </p>
                </div>
                <div className=' bg-amber-300 w-1/4 h-50 px-9 flex justify-center items-center flex-col text-black rounded-lg shadow-xl relative'>
                    <div className=' rounded-full shadow-xl bg-white flex justify-center items-center w-30 h-30 -translate-y-27.5 absolute' >
                        <GoClock className='text-amber-500 w-25 h-25 '/> 
                    </div>
                    <p className='text-center font-sans text-xl font-bold'>Apertura/Cierre</p>
                    <p className='text-center font-sans text-xl '>10 AM / 7 PM</p>
                </div>
            </div>
        </>
    )
}

export default ContactUs
