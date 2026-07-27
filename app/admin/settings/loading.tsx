import { Loader2 } from 'lucide-react'
import React from 'react'

const LoadingSettings = () => {
  return (
    <div className='flex items-center justify-center min-h-[60vh]'>
      <Loader2 className='h-10 w-10 animate-spin text-emerald-500' />
    </div>
  )
}

export default LoadingSettings
