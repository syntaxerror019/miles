---
title: 'Robotics & Engineering - Week of 12/07/26'
date: 2026-12-10T22:27:31-0500
tags: ['robotics-blog']
image: 'cover-off.webp'
draft: false
---

---

This week was a shortened week because we had a half day on Wednesday. I decided that it would be worth taking a break from the golf cart, and instead would be fun to make an attempt to fix my friends PlayStation 5 controller that had something called "Stick Drift"

He bought replacement joysticks for me that utilize hall effect sensors (magnetic readings instead of mechanical so they don't wear out) but he didn't know how to replace them himself. 

I took this as a challenge and just assumed it wouldn't be too hard.

On Monday and Tuesday I spent most of my time trying to disassemble the case and remove the PCB and small bits and pieces from the controller carefully without losing or breaking anything important. 

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/controller.webp"/></img>     
                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/conroller2.webp"/></img> 
                                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/cover-off.webp"/></img>                                                                           
    <br>    
</div> 

<br>

This took a lot longer than I expected, and I kept getting distracted by getting involved in other people's projects.

By Wednesday, I had the controller fully taken apart and with just the PCB exposed and ready to be worked on.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/board1.webp"/></img> 
                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/board2.webp"/></img>                                                                          
    <br>    
</div> 

<br>

It turns out that this became a two day soldering job just trying to remove the old joysticks. Each one had 14 pins that were all part of the joystick module. This meant that all 14 had to be free of resistance simultaneously in order to remove the component. If you have ever soldered something like this, I'm sure you are familiar with this pain. With the help of Andrew, we were able to desolder and hack our way to getting them both out... Not without making a mess of the PCB though.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/pads.webp"/></img>     
                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/pads2.webp"/></img> 
                                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 33%; height: auto;" src="/posts/12-07-26/pads3.webp"/></img>                                                                           
    <br>    
</div> 

<br>

Once we cleared all the pin holes out (which was relatively painless for the left stick but horrible for the right) I put the new ones in on the PCB. The left one fit right in perfectly with no issues and was able to be soldered pretty quickly. The right one however had some issues with blockages on the pin holes. Both ground pins for X and Y axese for this joystick were plugged with solder meaning the pins couldn't pass through to be soldered. We tried and tried to clear them out but it was too difficult. In the end I did a little bit of hacking but I think it should work just fine.

<br>

 <div style="display:flex">  
    <br>
            <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/new-sticks.webp"/></img>      
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/final.webp"/></img>                                                                          
    <br>    
</div> 

<br>

In this picture, you can see how I bent the GND pin of the joystick out and scraped away some solder mask on the circuit board. This reveals the copper underneath which can be transformed into a "pad" where I can apply solder. With this makeshift "pad" I attached the floating GND pin.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 70%; height: auto;" src="/posts/12-07-26/scrape.webp"/></img>                                                                          
    <br>    
</div> 

<br>

On another note, I figured it was finally time to clean up the golf cart map... The drivable area on the map was "auto-generated" and wasn't very realistic or up to date with what parts of the road are actually available to drive on. I updated this by opening the map file in gimp and very carefully annotating around the edges to expand or constrict roads and areas where the drivable area is and is not possible.

Here is a before and after, showing which zones the software will legally let the car drive and navigate into:

<br>

 <div style="display:flex">  
    <br>
            <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/map-b4.webp"/></img>      
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-07-26/map-a4.webp"/></img>                                                                          
    <br>    
</div> 

<br>