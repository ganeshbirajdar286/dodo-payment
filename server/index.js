import express from 'express';
import cors from 'cors';

import dotenv from 'dotenv';
import Dodopayments from 'dodopayments';

 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health',(req,res)=>{
    res.send('Server is healthy'); 
})

 const  client = new Dodopayments({
         bearerToken:process.env.DODO_PAYMENT_API_KEY_TEST,
         environment: 'test_mode',
    })

app.get("/api/products",async(req,res)=>{
   const products=await client.products.list()
   return res.json(products.items)
})
app.post("/api/checkout/onetime", async (req, res) => {

  try {

    const {
      product_id,
      email,
      name
    } = req.body;

    const checkout =
      await client.checkoutSessions.create({

        customer: {
          email: email,
          name: name,
        },

        product_cart: [
          {
            product_id: product_id,
            quantity: 1,
          },
        ],

        billing_currency: "USD",

        return_url:
          "http://localhost:5173/success",

        cancel_url:
          "http://localhost:5173/cancel",

      });

    res.status(200).json({
      success: true,
      checkout_url: checkout.checkout_url,
      session_id: checkout.session_id,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})