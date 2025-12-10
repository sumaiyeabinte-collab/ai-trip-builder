import React, { useEffect, useState } from 'react';
import { GeoapifyGeocoderAutocomplete, GeoapifyContext } from '@geoapify/react-geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css'; // or another style file
import { Input } from '@/components/ui/input';
import { SelectBudgetOptions, SelectTravelersList } from '@/constants/option';
import { Button } from '@/components/ui/button';



function CreateTrip() {
  const [place, setPlace] = useState();
  const [formData, setfromData] = useState({});
  const handleInputChange = (name, value) => {
    setfromData({
      ...formData,
      [name]: value
    })
  }

  useEffect(() => {
    console.log(formData);
  }, [formData])

  const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

  console.log("API KEY:", apiKey);

  return (
    <div className='max-w-4xl mx-auto px-5 mt-10 mb-20'>
      <h2 className='font-bold text-3xl'>Let Us Know Your Preferences ⛺⛵</h2>
      <p className='mt-3 text-gray-500 text-xl'>Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.</p>

      <div className='mt-16 flex flex-col gap-9'>

        {/* Destination */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is destination of choice?</h2>
          <GeoapifyContext apiKey={apiKey}>
            <GeoapifyGeocoderAutocomplete
              placeholder="Ex. Paris, France"
              value={place}
              onSelect={(value) => { setPlace(value); handleInputChange('location', value); }}
            />
          </GeoapifyContext>
        </div>

        {/* Duration */}
        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <Input placeholder={'Ex. 3'} type="number"
            onChange={(e) => handleInputChange('noOfDays', e.target.value)} />
        </div>

        {/* Budget */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is Your Budget?</h2>
          <p className='text-gray-500 text-sm mb-4'>The budget is exclusively allocated for activities and dining purposes.</p>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            {SelectBudgetOptions.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border rounded-lg hover:shadow-lg cursor-pointer transition-all hover:scale-105
               ${formData?.budget == item.title && 'shadow-lg border-black'}
               `}>
                <h2 className='text-4xl mb-2'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* Travelers */}
        <div>
          <h2 className='text-xl my-3 font-medium'>Who do you plan on traveling with on your next adventure?</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            {SelectTravelersList.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('traveler', item.people)}
                className={`p-4 border rounded-lg hover:shadow-lg cursor-pointer transition-all hover:scale-105
               ${formData?.traveler == item.people && 'shadow-lg border-black'}
               `}>
                <h2 className='text-4xl mb-2'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        <div className='my-10 flex justify-end'>
          <Button size="lg">Genie, Generate My Plan</Button>
        </div>

      </div>
    </div>
  );
}

export default CreateTrip;

