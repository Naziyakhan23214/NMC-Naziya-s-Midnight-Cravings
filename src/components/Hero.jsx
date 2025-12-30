import React, { useEffect, useRef } from "react";
import "./Hero.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const iceRef = useRef(null);
  const chatRef = useRef(null);
  const chat1Ref = useRef(null);
  const chat2Ref = useRef(null);
  const sectionRef = useRef(null);
  const section1HeadingRef = useRef(null);
  const section1ParaRef = useRef(null);

  
  useEffect(() => {
    gsap.fromTo(
      iceRef.current,
      { scale: 1 },
      {
        scale: 0.4,
        scrollTrigger: {
          trigger: ".section2",
          start: "top 80%",
          end: "bottom 40%",
          scrub: true,
        },
      }
    );
  }, []);

 
  useEffect(() => {
    gsap.utils.toArray(".rotate-img").forEach((img) => {
      gsap.fromTo(
        img,
        { rotate: -90, scale: 0.9 },
        {
          rotate: 0,
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  
  useEffect(() => {
    const heading = section1HeadingRef.current;
    const paragraph = section1ParaRef.current;

    gsap.set([heading, paragraph], { opacity: 0, x: 100 });

    gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    })
      .to(heading, {
        x: 0,
        opacity: 1,
        duration: 1,
      })
      .to(
        paragraph,
        {
          x: 0,
          opacity: 1,
          duration: 1,
        },
        "+=0.2"
      );
  }, []);

 
  useEffect(() => {
    const h2 = document.querySelector(".hero h2");
    const ice = iceRef.current;
    const heroTextH3 = document.querySelector(".hero-text h3");
    const heroTextP = document.querySelector(".hero-text p");

    gsap.set([h2, ice, heroTextH3, heroTextP], { opacity: 0 });
    gsap.set(h2, { x: 200 });
    gsap.set(ice, { y: 200 });
    gsap.set([heroTextH3, heroTextP], { y: 50 });

    gsap.timeline()
      .to(h2, { x: 0, opacity: 1, duration: 1 })
      .to(ice, { y: 0, opacity: 1, duration: 1 }, "-=0.4")
      .to(heroTextH3, { y: 0, opacity: 1, duration: 0.8 }, "+=0.2")
      .to(heroTextP, { y: 0, opacity: 1, duration: 0.8 }, "-=0.3");
  }, []);

  
  useEffect(() => {
    const ice = iceRef.current;
    const chat = chatRef.current;
    const chat1 = chat1Ref.current;
    const chat2 = chat2Ref.current;
    const section2 = document.querySelector(".section2");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        endTrigger: section2,
        end: "top+=100 top",
        scrub: true,
      },
    });

    tl.to(ice, { x: -400, y: 830 }, 0)
      .to(chat, { x: 40, y: 680 }, 0)
      .to(chat1, { x: -1000, y: 850 }, 0)
      .to(chat2, { x: -780, y: 1150 }, 0)
      .to(ice, { x: -10, y: 1600 });
  }, []);

  return (
    <>
      <div className="hero">
        <Navbar />
        <h2>CHINESE</h2>

        <img ref={iceRef} src="./images/noodles.png" alt="Ice" className="ice" />
        <img src="./images/veggies.png" alt="Veggies" className="cof" />

        <div className="hero-text">
          <h3>Hakka Noodles</h3>
          <p>
            Golden-brown noodles stir-fried to perfection with colorful bell peppers,
            cabbage, and carrots in a secret blend of sauces.
          </p>
        </div>

        <img ref={chatRef} src="./images/chilli.png" className="chat" />
        <img ref={chat1Ref} src="./images/chilli.png" className="chat1" />
        <img ref={chat2Ref} src="./images/chilli.png" className="chat2" />
      </div>

      <div className="section1" ref={sectionRef}>
        <div className="section1-img">
          <svg viewBox="0 0 200 200">
            <path
              fill="#0f0e0eff"
              d="M48.1,-69.6C58.4,-58.8,60,-39.4,63.8,-22.1C67.5,-4.7,73.5,10.5,71,24.6C68.6,38.7,57.7,51.6,44.5,58.8C31.3,65.9,15.6,67.2,-0.5,68C-16.7,68.7,-33.4,68.8,-45.6,61.3C-57.7,53.9,-65.4,38.8,-72.3,22.4C-79.2,5.9,-85.4,-11.9,-80,-25.2C-74.5,-38.4,-57.5,-47,-42.2,-56.3C-27,-65.5,-13.5,-75.3,2.7,-79.1C18.9,-82.8,37.8,-80.5,48.1,-69.6Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="section1-text">
          <h3 ref={section1HeadingRef}>Signature Chef’s Hakka Noodles</h3>
          <p ref={section1ParaRef}>
            Sizzles louder than your cravings.  
            Flavors that take you straight to the streets of Chinatown.
          </p>
        </div>
      </div>

      <div className="section2">
        <div className="flavor-card pink">
          <img src="./images/section2.png" className="img rotate-img" />
          <h3>Dragon Veg Manchurian</h3>
        </div>

        <div className="flavor-card brown">
          <h3>Fire Wok Hakka Noodles</h3>
        </div>

        <div className="flavor-card green">
          <img src="./images/pista-bg.png" className="img rotate-img" />
          <h3>Spicy Fusion Roll</h3>
        </div>
            
      </div>
    </>
  );
};

export default Hero;
