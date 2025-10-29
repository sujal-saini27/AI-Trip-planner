import React from 'react'
import { Textarea } from "@/components/ui/textarea"
import { Button } from '@/components/ui/button'
import { ArrowDown, Globe2, Landmark, Plane, Send } from "lucide-react"
import { title } from 'process'
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"

const suggestions=[
  {
    title:'Create New Trip',
    icon:<Globe2 className='text-blue-400 h-5 w-5 hover:text-white' />
  },
  {
    title:'Inspire me where to go',
    icon:<Plane className='text-green-500 h-5 w-5' />
  },
  {
    title:'Discover Hidden gems',
    icon:<Landmark className='text-orange-400 h-5 w-5' />
  },
  {
    title:'Adventure Destination',
    icon:<Globe2 className='text-yellow-600 h-5 w-5' />
  },
  
]
function Hero() {
  return (
    <div className='mt-24 w-full flex flex-col items-center space-y-6'>
        {/* Content  */}
    <div className='max-w-3xl w-full text-center space-y-6'>
        <h1 className='text-xl md:text-5xl font-bold whitespace-nowrap'>
        Hey, I'm your personal <span className='text-primary'>Trip Planner</span>
        </h1>

      <p className='text-lg'>Tell me what you want, and I'll handel the rest: Flights, Hotels, Trips Planner - all in seconds</p>
    
    {/*Input Box */}
    <div className='w-full max-w-3xl'>
      <div className='border rounded-2xl p-4 relative'>
          <Textarea placeholder='Create a trip for India to Dubai' className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'></Textarea>
            <Button size={'icon'} className='absolute bottom-6 right-6'>
                <Send className='h-4 w-4' />
            </Button>
      </div>
    </div>  

    {/* Suggestion list */}
    <div className='flex gap-5'>
        {suggestions.map((suggestions,index)=>(
            <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
              {suggestions.icon}
              <h2 className='text-sm'>{suggestions.title}</h2>
            </div>
        ))}
    </div>

      <h2 className='my-7 mt-14 flex gap-2 text-center'>Not Sure where to start? <strong>See how it works</strong><ArrowDown/></h2>
    {/* Video section */}
        <HeroVideoDialog
    className="block dark:hidden"
    animationStyle="from-center"
    videoSrc="https://www.example.com/dummy-video"
    thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
    thumbnailAlt="Dummy Video Thumbnail"
  />
 

        </div>
    </div>
  )
}

export default Hero;