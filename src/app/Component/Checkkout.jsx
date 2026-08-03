'use client'
import axios from "axios";

import { useElements,CardElement,useStripe } from "@stripe/react-stripe-js"


const Checkkout = () => {
    const stripe=useStripe();
    const element=useElements();

 
    const handlepayment=async()=>
    {
        if (!stripe || !element) {
    return;
    }
    const res=await axios.post(`http://localhost:5000/api/payment/create-payment-intent`,{amount:500})

    const ClientSecret=res.data.ClientSecret;
    

    
     const card=element.getElement(CardElement);
     
     const confirmpayment=await stripe.confirmCardPayment(ClientSecret,
        {
            payment_method:
            {
                card,
            }
        }
     )
     if(confirmpayment.error)
     {
        console.log("error in payemt confirmation");
     }
     else{
        alert("payment sucessful")
     }
    }

  return (
   <>
   <CardElement
  options={{
    style: {
      base: {
        fontSize: "16px",
        color: "#32325d",
        "::placeholder": {
          color: "#aab7c4",
        },
      },
      invalid: {
        color: "#fa755a",
      },
    },
  }}
/>
   <button onClick={()=>handlepayment()}>pay now</button>
   </>

  )
}

export default Checkkout