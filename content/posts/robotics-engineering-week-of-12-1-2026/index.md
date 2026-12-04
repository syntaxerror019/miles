---
title: Robotics & Engineering - Week of 12/1/2026
date: 2026-12-04T07:34:00-0500
tags:
  - robotics-blog
  - golf-cart
  - tachometer
image: PXL_20261203_203901865.jpg
draft: false
---

On Monday, I decided that it would be beneficial to add a more proper networking solution for the golf cart. I started by attaching a router to the roof running OpenWRT. I flashed it and configured it with TravelMate which allows it to be a client and connect to several wifi networks depending on which one is the best at any given location. 

![](PXL_20261201_171657231.jpg)

![](PXL_20261201_171702260.jpg)

This worked, but I realized that the switching time between wifi networks was pretty slow, making it usable but a bit difficult to have reliable uninterrupted wifi when on the move. Additionally, I attached a network switch and routed all the Ethernet cables so that the laptop can have a single Ethernet cable that connects to the router and all the LiDAR sensors. 

![](PXL_20261201_181410785.jpg)

On Tuesday I was trying to figure out why my waypoint model script wasn't working properly, as I had pretty much run out of ideas as to why it would turn either way too early or way too late. Im pretty sure that at least a portion of the issue revolved around the fact that the AI model had no idea how fast that the car was moving. I did some research in 7th period Tuesday, and discovered that the Ford Think has a tachometer line that pulses some amount of times per wheel revolution.

On Wednesday, I spent most of my time trying to measure things like pulses per revolution and the circumference of the wheel.

![](PXL_20261203_182054963.jpg)

![](PXL_20261203_182051147.jpg)

Once I figured out these numbers, I added component to our throttle-modulator breadboard circuit that consisted of a schmiit trigger to smooth out the signal coming from the tach and generated a perfect square wave for the MCU to interpret.

![](PXL_20261203_182058734.jpg)

![](PXL_20261203_213714131.jpg)

This actually worked very well... On Thursday I spent time with Jonas trying to find tune some parameters to get the speed accurate, but according to phone GPS and the 'Your Speed' radar signs, we are within +/-1mph! This is fine resolution for me!

And we got this cool photo of the car:

![](PXL_20261203_203901865.jpg)
