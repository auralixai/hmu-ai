import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Checkout stays off. The site has no buy buttons.
// Danny confirmed the two monthly prices. These amounts match the pricing page.
// blueprint: 9700 ($97 one-time). Kept off the site. No download is delivered.
// core: 300000 ($3,000/month)
// fractional: 750000 ($7,500/month)
// workshop: 99700 ($997 one-time). Kept off the site.
// Leave CHECKOUT_ENABLED unset. Do not turn it on from the site.
const CHECKOUT_ENABLED = process.env.CHECKOUT_ENABLED === "true";

const plans: Record<string, any> = {
  blueprint: {
    name: 'The AI Sales Blueprint',
    amount: 9700,
    mode: 'payment',
  },
  core: {
    name: 'Core Deployment',
    amount: 300000,
    mode: 'subscription',
    interval: 'month',
  },
  fractional: {
    name: 'Fractional Revenue Architect',
    amount: 750000,
    mode: 'subscription',
    interval: 'month',
  },
  workshop: {
    name: 'Executive Workshop (Houston)',
    amount: 99700,
    mode: 'payment',
  }
};

export async function POST(req: Request) {
  if (!CHECKOUT_ENABLED) {
    return NextResponse.json(
      {
        error:
          "Checkout is off. Apply at /contact.",
      },
      { status: 403 },
    );
  }

  try {
    const { planId } = await req.json();
    const plan = plans[planId];

    if (!plan) {
      return NextResponse.json({ error: 'Invalid plan ID' }, { status: 400 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
      apiVersion: '2024-06-20' as any,
    });

    const priceData: any = {
      currency: 'usd',
      product_data: {
        name: plan.name,
      },
      unit_amount: plan.amount,
    };

    if (plan.mode === 'subscription') {
      priceData.recurring = { interval: plan.interval };
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: priceData,
          quantity: 1,
        },
      ],
      mode: plan.mode,
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://hmu.ai'}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://hmu.ai'}/pricing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
