---
title: 'Robotics & Engineering - Week of 12/14/26'
date: 2026-12-17T20:35:29-0500
tags: ['robotics-blog']
image: 'final-pcb-top.webp'
draft: false
---

---

<div style="text-align:center; font-size:1.5em; margin: 0.5em 0 0.25em 0;"><strong>🎄 Xmas Post! (Last post of 2026) 🎄</strong></div>
<div style="text-align:center; font-size:0.95em; margin: 0 0 1em 0; opacity: 0.85;"><em>Happy holidays to everyone, whether you celebrate Christmas or not.</em></div>

<div id="xmas-snow" aria-hidden="true"></div>
<style>
#xmas-snow {
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow: hidden;
}
#xmas-snow .snowflake {
  position: absolute;
  top: -10%;
  color: #eaf6ff;
  text-shadow: 0 0 3px rgba(0, 0, 0, 0.35);
  user-select: none;
  animation-name: xmas-snow-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
@keyframes xmas-snow-fall {
  0% { transform: translateY(-10vh) translateX(0) rotate(0deg); }
  100% { transform: translateY(110vh) translateX(20px) rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  #xmas-snow .snowflake { animation: none; display: none; }
}
</style>
<script>
(function () {
  var root = document.getElementById('xmas-snow');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  var flakes = 70;
  var chars = ['❄', '❅', '❆'];
  for (var i = 0; i < flakes; i++) {
    var s = document.createElement('span');
    s.className = 'snowflake';
    s.textContent = chars[Math.floor(Math.random() * chars.length)];
    var size = 10 + Math.random() * 18;
    var duration = 7 + Math.random() * 10;
    var delay = Math.random() * 10;
    var drift = (Math.random() * 40 - 20).toFixed(0);
    s.style.left = (Math.random() * 100) + 'vw';
    s.style.fontSize = size.toFixed(1) + 'px';
    s.style.opacity = (0.45 + Math.random() * 0.55).toFixed(2);
    s.style.animationDuration = duration.toFixed(2) + 's';
    s.style.animationDelay = delay.toFixed(2) + 's';
    s.style.marginLeft = drift + 'px';
    root.appendChild(s);
  }
})();
</script>

This week I split my time between two golf cart improvements: Installing the new 120V inverter and finally bringing the backup alarm to work.

The new inverter showed up on Tuesday. It's a 1000W unit that steps the cart's 72V battery voltage up to 120V AC, which means we can charge laptops, run tools, and do other important things like putting Christmas lights on the car.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 20%; height: auto;" src="/posts/12-14-26/new-golf-cart-inverter.webp"/></img>  
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 20%; height: auto;" src="/posts/12-14-26/inverter-with-wires.webp"/></img>        
                <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 40%; height: auto;" src="/posts/12-14-26/xmas.webp"/></img>                                                                           
    <br>    
</div> 

<br>

Before wiring it in, I made custom power cables that were long enough to reach cleanly and heavy duty enough to handle the current. I crimped + soldered on terminals for the 72V battery side so the connection would be solid and safe under load.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/custom-inverter-power-cable.webp"/></img>  
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/custom-inverter-power-cable-terminals.webp"/></img>                                                                           
    <br>    
</div> 

<br>

After getting it wired to the 72V terminals on the battery, I tested it and it worked as expected. Having reliable 120V on the cart is going to be super convenient.

Once the inverter was confirmed working, I moved on to an older golf cart project: the backup alarm. This is a part I had worked on before, but it never made it to a finished, reliable version on the car.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 55%; height: auto;" src="/posts/12-14-26/old-pcb-from-sophomore-year.webp"/></img>                                                                           
    <br>    
</div> 

<br>

I started with a simple breadboard prototype. The circuit uses a 74HC14 Schmitt-trigger inverter as an oscillator... a capacitor charges and discharges through a resistor, and the Schmitt trigger's two thresholds flip the output high and low at a steady interval. That gives a square wave output that turns the alarm on and off about once per second.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 60%; height: auto;" src="/posts/12-14-26/simple-backup-alarm-breadboard.webp"/></img>                                                                           
    <br>    
</div> 

<br>

I probed the circuit on the oscilloscope to make sure it was behaving. You can see the capacitor's charge/discharge waveform and the clean square wave output from the Schmitt trigger.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/saw-wave-from-charge-discharge-caps-and-schmitt-trigger-backup-alarm-oscillator.webp"/></img>  
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/schmitt-trigger-square-wave-output-for-backup-alarm.webp"/></img>                                                                           
    <br>    
</div> 

<br>

With the prototype proven, I designed a PCB so everything could fit neatly in the car. The first attempt on Wednesday didn't go so well. Some of the traces were too close together, so the Bantam Tools desktop PCB mill couldn't clear the copper between them.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/pcb-with-traces-too-close-for-bantam-to-mill.webp"/></img>  
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/pcb-looks-good-in-bantam-software-now.webp"/></img>                                                                           
    <br>    
</div> 

<br>

After fixing the clearance issues in the design, the toolpaths looked good in the Bantam software and I milled the board again the next day.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 60%; height: auto;" src="/posts/12-14-26/pcb-being-milled.webp"/></img>                                                                           
    <br>    
</div> 

<br>

The second board came out much better. I soldered everything up and ended up with a compact little board ready to go into the cart.

<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/final-pcb-top.webp"/></img>  
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 46%; height: auto;" src="/posts/12-14-26/final-pcb-bottom.webp"/></img>                                                                           
    <br>    
</div> 

<br>

After assembling it, I installed it in the car and tested it out. The backup alarm works, which is a nice win for an old project that had been sitting around for a while. Between the inverter and the alarm, the golf cart picked up a couple of solid quality-of-life upgrades this week.

---

-- Warm Greetings from MVTHS Engineering...
<br>

 <div style="display:flex">  
    <br>
        <img onclick="window.location.href=this.src;" style="display: block; margin-left: auto; margin-right: auto; width: 60%; height: auto;" src="/posts/12-14-26/cozy-row.webp"/></img>                                                                           
    <br>    
</div> 

<br>
