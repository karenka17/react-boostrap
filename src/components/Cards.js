import React from 'react'
import Card from './Card' // Importación directa porque están en la misma carpeta
import Image1 from '../assets/java.png'
import Image2 from'../assets/python.png'
import Image3 from'../assets/c++.png'


const cards=[
  {
    id:1,
    title:'Curso de Java',
    image: Image1,
    instructor:'Ana Karen Cano Gonzalez',
    precio:'$1500 mxn',
    url:'https://www.uaemex.mx/'
  },

  {
    id:2,
    title:'Curso de python',
    image: Image2,
    instructor:'B. Samuel Lopez Razo',
    precio:'$1200 mxn',
    url:'https://www.google.com'
  },
  {
    id:3,
    title:'Curso de C++',
    image: Image3,
    instructor:'Victor de la O',
    precio:'$1100 mxn',
    url:'https://www.terra.com'

  }
]

export default function Cards() {
  console.log(cards)
  return (
    <div className="container d-flex justify-content-center align-items-center">
      <div className="row">
        {
          cards.map(c =>(
            <div className='col-md-4'key={cards.id}>
            <Card
            key={c.id}
            id={c.id}
            title={c.title}
            image={c.image}
            instructor={c.instructor}
            precio={c.precio} 
            url={c.url}/>
          </div>
          ) )
        }
       </div>
      </div>
    
  );
}