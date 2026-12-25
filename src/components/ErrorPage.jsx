import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
       <div className='min-h-screen bg-black flex flex-col items-center justify-center gap-6 px-4 text-center'>
         <div className='max-w-80 w-full'>
           <DotLottieReact
             src="https://lottie.host/7474c3c8-1af5-4afb-9f66-de823e61817a/AADq7TZVUc.lottie"
             loop
             autoplay
           />
         </div>
         <p className='text-gray-300 text-lg'>Something went wrong while loading this page.</p>
         <div className='flex gap-4'>
           <button
             onClick={() => window.location.reload()}
             className='px-5 py-2 bg-[#9B5DE5] hover:bg-[#00A8E8] text-white font-semibold rounded-lg transition'
           >
             Try Again
           </button>
           <Link
             to='/'
             className='px-5 py-2 bg-[#1E1E1E] hover:bg-[#2A2A2A] text-white font-semibold rounded-lg border border-[#9B5DE5] transition'
           >
             Go Home
           </Link>
         </div>
       </div>
    );
};

export default ErrorPage;