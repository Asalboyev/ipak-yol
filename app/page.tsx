import Banner from '@/components/banner'
import React from 'react'

const images = [
  "/1.1.jpg",
  "/1.2.jpg",
  "/1.3.jpg",
  "/1.4.jpg",
]

const Page = () => {
  return (
    <div className='w-full pb-8'>
      <div className='w-full h-[80px] flex justify-center items-center'>
        <img src="/logo.png" alt="Logo" />
      </div>

      <div className='2xl:w-[1440px] lg:w-[90%] md:w-[90%] w-[90%] mx-auto flex flex-col lg:gap-[80px] gap-6'>
        <div className='rounded-[24px] bg-white p-4 h-full'>
          <div className='w-full'>
            <Banner images={images} />
          </div>
          <div className='mt-4'>
            <p className='text-[16px] leading-[24px] text-[#62748E]'>Mahramov Azizbek Gulomjonovichga tegishli turar joy uyi</p>
            <h2 className='text-[24px] leading-[32px] text-[#0F172B] mt-2 font-semibold'>YATT Musayeva Sarvinoz Sobirjon qizi
Farg‘ona filiali</h2>
            <div className="w-full h-[1px] bg-[#E2E8F0] mt-[24px] mb-6"></div>
            <div className='flex flex-col gap-4'>
              <div className='flex justify-between'>
                <p className='text-[16px] leading-[24px] text-[#62748E]'>Joylashgan hudud</p>
                <p className='text-[#0F172B] text-[16px] leading-[24px]'>Farg’ona viloyati</p>
              </div>
              <div className='flex justify-between'>
                <p className='text-[16px] leading-[24px] text-[#62748E]'>Umumiy maydon</p>
                <p className='text-[#0F172B] text-[16px] leading-[24px]'>177,52 kv.m</p>
              </div>
              <div className='flex justify-between'>
                <p className='text-[16px] leading-[24px] text-[#62748E]'>Yer maydoni</p>
                <p className='text-[#0F172B] text-[16px] leading-[24px]'>600,00 kv.m</p>
              </div>
            </div>

            <div className="w-full h-[1px] bg-[#E2E8F0] mt-[24px] mb-6"></div>

            <div className='grid grid-cols-2 mt-6'>
              <div className='border-r border-[#E2E8F0]'>
                <p className='text-[16px] leading-[24px] text-[#62748E]'>Balans qiymati</p>
                <p className='text-[16px] leading-[24px] text-[#0F172B] mt-[4px]'>281,25 mln so‘m</p>
              </div>
              <div className='pl-6    '>
                <p className='text-[16px] leading-[24px] text-[#62748E]'>Sotuv qiymati</p>
                <p className='text-[16px] leading-[24px] text-[#0F172B] mt-[4px]'>315 mln so‘m</p>
              </div>
            </div>

            <div className='bg-[#F5F5F7] w-full rounded-[16px] flex justify-between items-center gap-4 p-4 mt-6'>
              <h2 className=''>Farg‘ona viloyati, Uchko‘prik tumani, Oqsuv MFY, Imomboki ko‘chasi, 55-uy</h2>
              <div className='w-[48px] min-w-[48px] h-[48px] rounded-[12px] bg-[#00C16A] flex justify-center items-center'>
                <img src="/location.png" alt="loc" />
              </div>
            </div>

            <p className='text-[16px] leading-[24px] text-[#90A1B9] mt-6'>Balansga qabul qilingan sana: 2025-yil mart</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page