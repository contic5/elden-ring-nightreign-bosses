import { useState,useEffect } from 'react'
import './App.scss'
import ExpeditionElement from './ExpeditionElement.jsx';

import get_excel_data from './get_excel_data.js'

const file_name="Elden_Ring_Nightreign_Bosses.xlsx";

function App() 
{
  function handleExpeditionElements()
  {
    let expedition_elements_temp=[];
    for(let expedition_name of expeditions_names)
    {
      let filtered_bosses=[...bosses];
      filtered_bosses=filtered_bosses.filter(filtered_boss => filtered_boss[expedition_name]!=0);
      expedition_elements_temp.push(<ExpeditionElement expedition_name={expedition_name} bosses={filtered_bosses} key={expedition_name}></ExpeditionElement>);
    }
    setExpeditionElements(expedition_elements_temp);
  }
  //The main data values
  const [expeditionElements,setExpeditionElements]=useState([]);
  const [bosses,setBosses]=useState(null);
  const expeditions_names=["Tricephalos","Gaping_Jaw","Sentient_Pest","Augur","Equilibrious_Beast","Darkdrift_Knight","Fissure_in_the_Fog","Night_Aspect","Balancers","Dreglord"];

  useEffect(()=>
  {
    get_excel_data(file_name).then(setBosses);
  },[]);

  useEffect(()=>
  {
    if(bosses&&bosses.length>0)
    {
      handleExpeditionElements();
    }
  },[bosses]);

  if(!bosses)
  {
    return (
      <>
      <h1>Loading Data</h1>
      </>
    )
  }
  return (
    <>
    <h1 id="title">Elden Ring Nightreign Expeditions</h1>
    <div>{expeditionElements}</div>
    <h1>Works Cited</h1>
    <p>
    <a href="https://www.rockpapershotgun.com/elden-ring-nightreign-bosses">https://www.rockpapershotgun.com/elden-ring-nightreign-bosses</a>
    </p>
    </>
  )
}

export default App;
