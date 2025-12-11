import React from 'react'
import { navLinks } from '../Constants/index'
import logo from '../assets//images/logo.png'
let menu='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAb1BMVEX///8REREAAAAMDAzo6OgZGRnv7+8EBATr6+vQ0NA/Pz/W1tZnZ2fIyMgXFxfx8fE6Ojq0tLSFhYW9vb3h4eGkpKQcHBxOTk52dnZISEiBgYFtbW3Kysr4+PgoKCgpKSmXl5dfX1+2traNjY2fn5+SP9DdAAAB10lEQVR4nO3d3U4iQRCA0aYaQQEFFdRVEdR9/2fcmbs18WI3qWQq5pw3+NLMD0nXdGsAAAAAAAAAAAAAk1jM61jk5603Ucvs6To18DOiz0rpEb/meYHPMXXQd+JmmxV4XTJwSHzJKtwtp275Xp9d5gReFl3CYRHXOYVVf6RD4VVO4X3dwqQ1fK1a2G+SnvzHqoWxyQls7almYo99VmHbVUxcxm1aYNuOb6W9lIi3+7zAwfru8e2ikNPm9pgaCAAAAAAAAAAAAKUszrupp2S+uNjk7kxsh4hlqaGZHnF6TQw8V5sJGmXuoL2quEU4dRf0qmbhLN6TAudFA/OmggrPzCRNlBSemUmaCvr5a7ivWph2HbZe8Gk4SruXDm80U7d8K3Mq6LFiYo9DWmA7bsrNci8jc+xpcPX0MPXfia9WB1NBAAAAAAAAAAAA/GDbw/tp6m94/+Vt9XJIPGVm8HFT7Jvsy4h4TtydeKi2u3TUY5UWuK64RXgQd1mFJTdBD/pD0nFITtKZjpN0/lXZNew96ZlY9VY6i8ecwNYeip5KlnUZjhdiwQf+EPiZFdja73IjM+Mw9zkvsLX9XbGRmeGtNPfNe1TpHNJ52tmOAAAAAAAAAAAAAP/lD062L9KiPZuiAAAAAElFTkSuQmCC'
const Navbar = () => {
  return (
     <header className='padding-x absolute z-10 w-full mt-0'>
      <nav className=' flex  justify-between items-center max-container'>
      
      <a href='/'><img src={logo} width={80} height={40} alt="Anime Logo" className='rounded-full object-cover w-40' /></a>

      <ul className=' flex-1 flex justify-center items-center gap-16 max-lg:hidden '>
        {
          navLinks.map((links)=>(
            <li key={links.id}>
                <a href={links.link}>
                  <h3 className='font-Palanquin sm:text-[20px] text-white font-semibold shadow-2xl'>{links.title}</h3>
                </a>
            </li>
          ))
        }
      </ul>

      <div>
        <img src={menu} alt="menu-icon" width={35} height={55} className='max-lg:block hidden rounded-md' />
      </div>
      </nav>
     </header>
  )
}

export default Navbar