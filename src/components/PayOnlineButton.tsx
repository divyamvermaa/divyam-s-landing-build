import { CURRENCY, PAYMENTS_ENABLED, PROVIDER, RAZORPAY_KEY_ID } from "@/config/payments";

export function PayOnlineButton() {
  if (!PAYMENTS_ENABLED) return null;

  const loadProvider = () => {
    if (PROVIDER !== "razorpay" || document.querySelector("script[data-payment-provider]")) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset["paymentProvider"] = PROVIDER;
    script.dataset["key"] = RAZORPAY_KEY_ID;
    script.dataset["currency"] = CURRENCY;
    document.head.appendChild(script);
  };

  return (
    <button type="button" onClick={loadProvider}>
      Pay online
    </button>
  );
}