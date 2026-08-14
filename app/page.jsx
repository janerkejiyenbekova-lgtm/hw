"use client"
import React, { useState } from 'react'
import { cars } from './data'


const Home = () => {

const[cat,setCat,] = useState("All")
const filterCats = cat === "All" ? cars : cat === "Best" ? cars.filter(el =>
el.isBest === true) : cat === "Sale" ? cars.filter(el => el.isSale === true)
: cars.filter(el => el.category === cat)



  return (
    <>
    <nav>
        <div onClick={()=> setCat("All")} className="cat">
            <img src="https://cdn-icons-png.flaticon.com/512/5110/5110770.png" alt="" />

        </div>
        <div onClick={()=> setCat('Sport')} className="cat">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnoqPV96AjivjnpRNgre6yLTTOhrqznr0psOw1OV4Ryg1YNvCNOOD-hmqu&s=10" alt="" />
            <p>Sport</p>
        </div>
        <div onClick={()=> setCat('Luxury')}  className="cat">
            <img src="https://media.architecturaldigest.com/photos/66758a12539a07cf706eefaa/2:3/w_1500,h_2250,c_limit/EMBARGO-BUGATTI-World-Premiere-Presskit-Images-26.jpg" alt="" />
            <p>Luxury</p>
        </div>
        <div onClick={()=> setCat('SUV')} className="cat">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtITupVmwmXIs-3_BSt5imaGV7wA7af3v6E71yZExbycgJXgLrFr1CS8c&s=10" alt="" />
            <p>SUV</p>
        </div>
       
        <div onClick={()=> setCat('Electric')} className="cat">
            <img src="https://media.architecturaldigest.com/photos/5fb4008a3ec62d20cc008aa5/16:9/w_2560%2Cc_limit/lucid-air-exterior-09.jpg" alt="" />
            <p>Electric</p>
        </div>
      
        <div onClick={()=> setCat('Sedan')} className="cat">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWVMFYWyGbign_Xi12CxTUMgmqOHKhQLJw9AUOvCkLEg&s" alt="" />
            <p>Sedan</p>
        </div>
         </nav>


         <nav>
            <button onClick={()=> setCat('Best')} className='best'>Best products</button>
            <button onClick={()=> setCat('Sale')} className='sale'>Sale products</button>
         </nav>

        <div className="wrap">
            {filterCats.map((el)=>(
                <div className="card" key={el.id}>
               <img src={el.images[2]} alt="" />
               {el.isBest && <button style={{backgroundColor:"blue"}}>Best</button>}
               {el.isSale && <button style={{backgroundColor:"red"}}>Sale</button>}
               <p>{el.name}</p>
               <p>{el.price.toLocaleString()}so'm</p>
               <div className="colors">
                {el.color.map(col=>(
                    <span style={{backgroundColor:col.code}} key={col.color}></span>
                ))}
               </div>
                </div>
            ))}
        </div>
   
    </>
  )
}

export default Home