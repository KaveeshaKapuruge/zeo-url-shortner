import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React, { use } from 'react'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const LandingPage = () => {

    const [longUrl,setLongUrl] = useState ();
    const Navigate = useNavigate();
    const handleShorten = (e)=>{
        e.preventDefault()
        if(longUrl)Navigate('/auth?createNew=${longUrl}')
    }
  return (
    <div className='flex flex-col items-center'>
      <h2 className='my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold '>
        The only URL Shortner <br /> you &rsquo;ll ever need! 👇
      </h2>

      <form  onSubmit={handleShorten} className='sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2'>
        <Input 
        type="url" 
        value={longUrl}
        placeholder="Enter your Longgggg url here"
        onChange={(e) => setLongUrl(e.target.value)}
        className="h-full flex-1 py-4 px-4"
        />
        <Button className="h-full" variant="destructive">Shorten URL !</Button>
      </form>
        <img src="" alt="web-banner" className='w-full my-11 md:px-11'/>

        <Accordion type="multiple" collapsible className="w-full md:px-11">
        <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
        </AccordionItem>
        </Accordion>

    </div>
  )
}

export default LandingPage
