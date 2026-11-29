import React from 'react';

// Invented brand names for the demo.
const brands = ['NORTHLINE', 'Juniper & Oak', 'MARLOWE', 'Fieldday', 'ATLAS NINE'];

export const BrandsCarousel = () => {
  const duplicatedItems = [...brands, ...brands];

  return (
    <section className='carousel_container overflow-hidden bg-black w-[100vw] py-5'>
      <ul id='carousel_items' className='inline-flex animate-slide w-[200vw] justify-around '>
        {duplicatedItems.map((brand, index) => (
          <li key={index} aria-hidden={index >= brands.length} className='text-center text-white px-5 text-xl md:text-3xl font-semibold whitespace-nowrap'>
            {brand}
          </li>
        ))}
      </ul>
    </section>

  );
};
