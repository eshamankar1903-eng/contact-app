import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { IoSearch } from "react-icons/io5";
import { FaCirclePlus } from "react-icons/fa6";
import { getDoc, onSnapshot } from 'firebase/firestore'
import { db } from './config/firebase';
import { collection,getDocs } from 'firebase/firestore';
import{HiOutlineUserCircle} from 'react-icons/hi';
import {IoMdTrash} from 'react-icons/io';
import {RiEditCircleLine} from 'react-icons/ri'
import ContactCard from './components/ContactCard';
import Modal from './components/Modal';
import AddAndUpdateContact from './components/AddAndUpdateContact';
import useDisclose from './Hooks/useDisclose';
import { ToastContainer,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NotFoundContact from './components/NotFoundContact';

const App = () => {

  const [contacts, setContacts]= useState([])

   const {isOpen,onClose ,onOpen} = useDisclose();

  useEffect(()=>{
    const getContacts = async ()=>{
      try{

        const contactsRef= collection(db,"contacts")
       

        onSnapshot(contactsRef,(snapshot)=>{
           const contactLists= snapshot.docs.map((doc)=>{
          return  {
            id:doc.id,
            ...doc.data()
          }
        })
        setContacts(contactLists)
        return contactLists;
        })
       
      } catch(error){

      console.log(error)

      }
    }
    getContacts();
  },[])

  const  filterContacts=(e)=>{
    const value= e.target.value;

    const contactsRef= collection(db,"contacts")
       

        onSnapshot(contactsRef,(snapshot)=>{
           const contactLists= snapshot.docs.map((doc)=>{
          return  {
            id:doc.id,
            ...doc.data()
          }
        })

        const filteredContacts= contactLists.filter((contact)=> contact.name.toLowerCase().includes(value.toLowerCase()))

        setContacts(filteredContacts)

        return filteredContacts;
        })
       
  }

  return (

    <>
    <div className='mx-auto max-w-[370px] px-4'>
       <Navbar/>

       <div className='flex gap-2'>
         <div className='relative flex flex-grow items-center'>
        <IoSearch  className='absolute ml-1 text-3xl text-white'/>

        <input onChange={filterContacts} type="text" className='pl-9 text-white flex-grow border bg-transparent border-white rounded-md h-10' />
       </div>
       
        <FaCirclePlus onClick={onOpen} className='text-5xl cursor-pointer text-white' />
       
       </div>

       <div className='mt-4 flex flex-col gap-3'>
        { contacts.length <=0? (<NotFoundContact/>) :
          contacts.map((contact)=>(
            <ContactCard key={contact.id} contact={contact} />

            
          ))
        }
       </div>

    </div>
  <AddAndUpdateContact isOpen={isOpen} onClose={onClose} />
  <ToastContainer position='bottom-center' />

     
    
    </>
  )
};

export default App