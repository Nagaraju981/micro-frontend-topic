import { mount } from './markeing/MarketingApp'
import React, { useEffect, useRef } from 'react'

export default ()=>{
    const ref = useRef(null);
    useEffect(()=>{
        mount(ref.current)
    })
    return <div ref={ref} />
}