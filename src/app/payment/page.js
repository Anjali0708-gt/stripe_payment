'use client'
import { Elements } from "@stripe/react-stripe-js"
import {stripePromise} from '../lib/strip.js'
import Checkkout from '../Component/Checkkout.jsx'
const payment = () => {
  return (
    <>
    <Elements stripe={stripePromise}>
     <Checkkout/>
    </Elements>
    
    </>
    
  )
}

export default payment 