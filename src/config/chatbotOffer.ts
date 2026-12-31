// The one-week chatbot offer. Set both values to open the page for payment.
//
// paymentLink: a LIVE Stripe Payment Link (https://buy.stripe.com/..., never test_...).
// price: exactly what that link charges, per language, e.g. { en: "CHF 100, one-off", de: "CHF 100, einmalig" }.
//
// While either is empty the page still collects the answers, but says that the
// price and payment link follow by email instead of sending people to Stripe.
export const chatbotOffer: { paymentLink: string; price: { en: string; de: string } } = {
  paymentLink: "",
  price: { en: "", de: "" },
};

if (chatbotOffer.paymentLink && !/^https:\/\/buy\.stripe\.com\/(?!test_)\w+$/.test(chatbotOffer.paymentLink)) {
  throw new Error("chatbotOffer.paymentLink must be a live https://buy.stripe.com/ link");
}

export const canPay = Boolean(chatbotOffer.paymentLink && chatbotOffer.price.en && chatbotOffer.price.de);
