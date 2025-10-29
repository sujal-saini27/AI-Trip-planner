// Importing the Button component from your UI components folder (custom button styled using Tailwind/shadcn)
import { Button } from '@/components/ui/button'

// Importing Next.js Image component for optimized image loading and automatic resizing
import Image from 'next/image'

// Importing Next.js Link component for client-side navigation (avoids full page reload)
import Link from 'next/link'

// Importing React (required when using JSX syntax)
import React from 'react'

// Defining a constant array 'menuOptions' that contains the navigation items for the header menu
// Each object has a 'name' (text to display) and a 'path' (URL route to navigate)
const menuOptions = [
    {
        name: 'Home',
        path: '/'
    },
    {
        name: 'Pricing',
        path: '/pricing'
    },
    {
        name: 'Contact us',
        path: '/contact-us'
    },
]

// Defining the main functional component 'Header'
function Header() {
  return (
    // Main container div for the header
    // 'flex' → makes it a flex container
    // 'justify-between' → pushes logo to left and buttons to right
    // 'items-center' → vertically centers everything
    // 'p-4' → adds padding around the header
    <div className='flex justify-between items-center p-4'>

        {/* Left side: Logo and title */}
        <div className='flex gap-2 items-center'>
            {/* 'flex' → puts logo and text in a row
                'gap-2' → adds space between them
                'items-center' → vertically aligns them */}

            {/* Logo image 
                src = path to the image file
                alt = alternate text (important for accessibility)
                width & height = image dimensions */}
            <Image src={'/logo.svg'} alt='logo' width={30} height={30} />

            {/* Website name text with bold font and large size */}
            <h2 className='font-bold text-2xl'>AI trip planner</h2>
        </div>
        
        {/* Middle part: Navigation menu */}
        <div className='flex gap-8 items-center'>
            {/* 'flex' → aligns menu items in a row
                'gap-8' → adds spacing between each menu item */}

            {/* Mapping through the menuOptions array to display each menu link */}
            {menuOptions.map((menu)=>(

              // Next.js Link component to navigate between pages without refreshing
              <Link key={menu.path} href={menu.path}>
                  
                  {/* Text for each menu item */}
                  {/* 'text-lg' → medium-large font size
                      'hover:scale-105' → slightly increases size when hovered
                      'transition-all' → smooth animation
                      'hover:text-primary' → changes text color on hover */}
                  <h2 className='text-lg hover:scale-105 transition-all hover:text-primary'>
                    {menu.name}
                  </h2>

              </Link>               
            ))}
        </div>

        {/* Right side: "Get started" button */}
        {/* Custom Button component imported from your UI library */}
        <Button>
            Get started   
        </Button>
     
    </div>
  )
}

// Exporting the Header component so it can be imported and used in other files (like layout or pages)
export default Header;
