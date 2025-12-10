import React, { useEffect, useState } from 'react';
import { GeoapifyGeocoderAutocomplete, GeoapifyContext } from '@geoapify/react-geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css'; // or another style file
import { Input } from '@/components/ui/input';
import { SelectBudgetOptions, SelectTravelersList } from '@/constants/option';
import { Button } from '@/components/ui/button';



function CreateTrip() {
  const [place, setPlace] = useState();
  const [formData, setfromData] = useState({});
  const handleInputChange=(name, value)=>{
    setfromData({
      ...formData,
      [name]:value
    })
  }

  useEffect(()=>{
    console.log(formData);
  },[formData])

  const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

  console.log("API KEY:", apiKey);

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Let Us Know Your Preferences ⛺⛵</h2>
      <p className='mt-3 text-gray-500 text-xl'>Just provide some basic information</p>

      <div className='mt-20 flex flex-col gap-10'>
        <h2 className='text-xl my-3 font-medium'>Your destination...</h2>

        <GeoapifyContext apiKey={apiKey}>
          <GeoapifyGeocoderAutocomplete
            placeholder="Enter destination"
            value={place}
            onSelect={(value) => {setPlace(value);handleInputChange('location', value);
}}
          />
        </GeoapifyContext>

        <div>
          <h2 className='text-xl my-3 font-medium'>Expected Trip Duration</h2>
          <Input placeholder={'Ex.7'} type="number"
          onChange={(e)=>handleInputChange('noOfDays',e.target.value)} />
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>Your budget for experiences & tastes</h2>
          <p>This budget is exclusively allocated for activites & dinning purpose .</p>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectBudgetOptions.map((item, index)=>(
              <div key={index} 
               onClick={()=>handleInputChange('budget',item.title)}
               className='p-4 border cursor-pointer rounded-lg hover:shadow-lg'>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
                <h2 className='text-green-500'>{item.range}</h2>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>So, Who you're traveling with ?</h2>
          <div className='grid grid-cols-4 gap-5 mt-5'>
            {SelectTravelersList.map((item, index)=>(
              <div key={index}
               onClick={()=>handleInputChange('traveler',item.people)}
              className='p-4 border cursor-pointer rounded-lg hover:shadow-lg'>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
                <h2 className='text-green-500'>{item.range}</h2>
              </div>
            ))}
          </div>
        </div>

        <div className='my-10 justify-end flex'>
          <Button>Genie, Generate My Plan</Button>
        </div>

        
      </div>
    </div>
  );
}

export default CreateTrip;

