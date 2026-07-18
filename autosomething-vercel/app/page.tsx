"use client";

import Link from "next/link";
import { useState } from "react";

const makes = ["Chevrolet", "Ford", "Honda", "Jeep", "Porsche", "Toyota"];
const models: Record<string, string[]> = {
  Chevrolet: ["Camaro", "Corvette", "Silverado"], Ford: ["Bronco", "F-150", "Mustang"],
  Honda: ["Accord", "Civic", "CR-V"], Jeep: ["Gladiator", "Grand Cherokee", "Wrangler"],
  Porsche: ["911", "Cayenne", "Macan"], Toyota: ["4Runner", "Camry", "Tacoma"],
};

function Arrow() { return <span aria-hidden="true">→</span>; }

function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="trust-strip"><span>✓</span> Custom fit <i/> Made in the USA <i/> Expert support: (505) 515-9026</div>
    <header className="site-header">
      <Link className="wordmark" href="/">Auto<span>Something</span></Link>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? "×" : "☰"}</button>
      <nav className={open ? "open" : ""}>
        <a href="#collections">Floor Mats</a><a href="#finder">Shop by Vehicle</a><a href="#why">Why AutoSomething</a><a href="#support">Support</a>
      </nav>
      <div className="header-tools"><button aria-label="Search">⌕</button><button aria-label="Shopping bag">Bag <b>0</b></button></div>
    </header>
  </>;
}

function VehicleFinder({compact=false}:{compact?:boolean}) {
  const [year,setYear]=useState(""); const [make,setMake]=useState(""); const [model,setModel]=useState("");
  return <div className={`finder ${compact ? "compact" : ""}`} id="finder">
    <label><span>Year</span><select value={year} onChange={e=>setYear(e.target.value)}><option value="">Select year</option>{Array.from({length:18},(_,i)=>2026-i).map(y=><option key={y}>{y}</option>)}</select></label>
    <label><span>Make</span><select value={make} onChange={e=>{setMake(e.target.value);setModel("")}}><option value="">Select make</option>{makes.map(x=><option key={x}>{x}</option>)}</select></label>
    <label><span>Model</span><select value={model} disabled={!make} onChange={e=>setModel(e.target.value)}><option value="">Select model</option>{(models[make]||[]).map(x=><option key={x}>{x}</option>)}</select></label>
    <Link className={`button primary ${year&&make&&model ? "ready" : ""}`} href={year&&make&&model ? "/lloyd-rubbertite" : "#finder"}>Find my mats <Arrow/></Link>
  </div>;
}

export default function Home() {
  return <main>
    <Header/>
    <section className="hero">
      <div className="hero-copy eyebrow-wrap"><p className="eyebrow">Custom-made protection. Expertly matched.</p><h1>A better fit<br/>for every mile<span>.</span></h1><p className="hero-lede">Premium custom-fit protection for your car, truck, or SUV, without the guesswork.</p><div className="hero-actions"><a className="button primary" href="#finder">Find mats for your vehicle <Arrow/></a><Link className="text-link" href="/lloyd-rubbertite">Explore Lloyd Mats <Arrow/></Link></div></div>
      <div className="hero-image" role="img" aria-label="Custom-fit Lloyd floor mat in a premium vehicle interior"/>
      <VehicleFinder/>
    </section>

    <section className="intro section" id="why"><p className="eyebrow">Why custom fit matters</p><div className="intro-grid"><h2>Not a universal mat.<br/>A match for your vehicle.</h2><div><p>Generic mats leave gaps, slide underfoot, and hide the interior you paid for. AutoSomething pairs your exact year, make, and model with protection cut specifically for it.</p><a className="text-link" href="#collections">See the difference <Arrow/></a></div></div></section>

    <section className="benefits"><article><b>01</b><h3>Made for your floorboard</h3><p>Patterns matched to your exact vehicle, including factory-compatible anchors.</p></article><article><b>02</b><h3>Built your way</h3><p>Choose carpet, all-weather materials, colors, bindings, and personalization.</p></article><article><b>03</b><h3>Help from real experts</h3><p>Questions before ordering? Call and talk through the options with us.</p></article></section>

    <section className="collections section" id="collections"><div className="section-heading"><div><p className="eyebrow">Lloyd Mats collection</p><h2>Protection that fits how you drive.</h2></div><Link className="text-link" href="/lloyd-rubbertite">View all floor mats <Arrow/></Link></div><div className="product-grid"><Link href="/lloyd-rubbertite" className="product-card featured"><div className="product-image rubbertite"/><div className="product-info"><span>All-weather protection</span><h3>Rubbertite™</h3><p>Flexible, low-profile rubber with hundreds of spill-catching wells.</p><b>From $65</b></div></Link><article className="product-card"><div className="product-image northridge"/><div className="product-info"><span>Rugged all-weather</span><h3>Northridge™</h3><p>Deep channels and durable coverage for hard-working interiors.</p><b>From $54.99</b></div></article></div></section>

    <section className="support-banner" id="support"><div><p className="eyebrow">Unsure what fits?</p><h2>Talk to someone who knows mats.</h2></div><div><p>We’ll help you compare materials, confirm your vehicle, and order with confidence.</p><a className="button light" href="tel:+15055159026">Call (505) 515-9026 <Arrow/></a></div></section>
    <footer><Link className="wordmark inverse" href="/">Auto<span>Something</span></Link><p>Custom-fit automotive protection for cars, trucks, and SUVs.</p><div><a href="#collections">Floor Mats</a><a href="#finder">Shop by Vehicle</a><a href="#support">Support</a></div><small>© 2026 Auto Accessories Unlimited</small></footer>
  </main>;
}
