"use client";

import Link from "next/link";
import { useState } from "react";

const makes = ["Chevrolet","Ford","Honda","Jeep","Porsche","Toyota"];
const colors = ["Black","Gray","Tan","Red","Clear"];

export default function ProductPage(){
  const [step,setStep]=useState(1); const [year,setYear]=useState(""); const [make,setMake]=useState(""); const [model,setModel]=useState(""); const [color,setColor]=useState("Black");
  const configured=year&&make&&model;
  return <main className="product-page">
    <div className="trust-strip"><span>✓</span> Custom fit <i/> Made in the USA <i/> Expert support: (505) 515-9026</div>
    <header className="site-header"><Link className="wordmark" href="/">Auto<span>Something</span></Link><nav><Link href="/">Floor Mats</Link><a href="#configure">Shop by Vehicle</a><a href="#details">Why Rubbertite</a><a href="tel:+15055159026">Support</a></nav><div className="header-tools"><button aria-label="Search">⌕</button><button>Bag <b>0</b></button></div></header>
    <div className="breadcrumb"><Link href="/">Home</Link><span> / </span><a href="#">Lloyd Floor Mats</a><span> / </span>Rubbertite™</div>
    <section className="product-hero">
      <div className="gallery"><div className="gallery-main"/><div className="gallery-note"><b>Made for your exact vehicle</b><span>Pattern-matched fit with compatible safety anchors.</span></div></div>
      <div className="product-buy" id="configure"><p className="eyebrow">Lloyd Mats · All-weather</p><h1>Rubbertite™ Custom-Fit Floor Mats</h1><div className="rating">★★★★★ <a href="#details">4.9 · See why drivers choose Rubbertite</a></div><p className="product-lede">Low-profile, heavyweight rubber protection that traps water, mud, snow, and spills without the bulky sidewalls.</p><div className="price"><span>Starting at</span><b>$65.00</b><small>Final price depends on your vehicle and coverage.</small></div>
        <div className="configurator">
          <div className="step-head"><b>1</b><div><h2>Tell us what you drive</h2><p>We’ll only show options made to fit your vehicle.</p></div>{configured&&<button onClick={()=>setStep(1)}>Edit</button>}</div>
          {step===1&&<div className="config-fields"><label>Year<select value={year} onChange={e=>setYear(e.target.value)}><option value="">Select year</option>{Array.from({length:18},(_,i)=>2026-i).map(y=><option key={y}>{y}</option>)}</select></label><label>Make<select value={make} onChange={e=>setMake(e.target.value)}><option value="">Select make</option>{makes.map(x=><option key={x}>{x}</option>)}</select></label><label>Model<select value={model} disabled={!make} onChange={e=>setModel(e.target.value)}><option value="">Select model</option>{["Base model","Premium trim","Sport trim"].map(x=><option key={x}>{x}</option>)}</select></label><button className="button primary full" disabled={!configured} onClick={()=>setStep(2)}>Confirm my vehicle →</button></div>}
          <div className={`step-head ${step<2?"locked":""}`}><b>2</b><div><h2>Choose your coverage</h2><p>Front row, rear row, cargo area, or complete protection.</p></div></div>
          {step===2&&<div className="coverage-grid">{["Front row","Front + rear","Cargo area","Complete set"].map((x,i)=><button onClick={()=>setStep(3)} key={x}><span>{x}</span><small>{i===0?"Most popular":"Custom priced"}</small></button>)}</div>}
          <div className={`step-head ${step<3?"locked":""}`}><b>3</b><div><h2>Select a color</h2><p>Choose from 13 colors and clear.</p></div></div>
          {step===3&&<div><div className="swatches">{colors.map((x,i)=><button className={color===x?"selected":""} onClick={()=>setColor(x)} key={x}><i style={{background:["#171717","#717477","#b59a76","#8b201f","#d7d7cf"][i]}}/>{x}</button>)}</div><button className="button primary full">Review my custom mats →</button></div>}
        </div>
        <div className="confidence"><span>✓ Secure checkout</span><span>✓ Fit checked before production</span><span>✓ Expert phone support</span></div>
      </div>
    </section>
    <section className="detail-section" id="details"><div><p className="eyebrow">Protection without the bulk</p><h2>Engineered to catch the mess. Designed to belong.</h2></div><p>Hundreds of molded wells capture moisture and debris while the textured non-slip face and factory-compatible anchors help the mats stay exactly where they should. When they get dirty, remove them and rinse them clean.</p></section>
    <section className="feature-row"><article><b>01</b><h3>All-weather flexibility</h3><p>Heavyweight composition rubber stays flexible even in sub-freezing temperatures.</p></article><article><b>02</b><h3>Secure underfoot</h3><p>Non-skid nib backing and vehicle-compatible anchors help prevent sliding.</p></article><article><b>03</b><h3>Easy to live with</h3><p>Low-profile protection removes easily and cleans with a simple spray of a hose.</p></article></section>
    <section className="fit-promise"><div><p className="eyebrow">The AutoSomething fit promise</p><h2>Your order gets checked before it gets made.</h2></div><div><p>Custom products deserve more than a generic checkout. We verify your vehicle details and help resolve questions before production begins.</p><a className="button light" href="tel:+15055159026">Talk to a fit expert →</a></div></section>
    <footer><Link className="wordmark inverse" href="/">Auto<span>Something</span></Link><p>Custom-fit automotive protection for cars, trucks, and SUVs.</p><div><Link href="/">Home</Link><a href="#configure">Configure</a><a href="tel:+15055159026">Support</a></div><small>© 2026 Auto Accessories Unlimited</small></footer>
  </main>
}
