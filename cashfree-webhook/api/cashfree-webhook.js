export default async function handler(req, res) {
  if (req.method === 'POST') {
    const data = req.body;

    if (data.order_status === 'PAID') {
      // ✅ Payment success — yahan tu apna logic likh sakta hai
      // Jaise database update karna, ya ek file me likhna, etc.
      console.log("Payment success:", data.order_id);

      // Optionally, tu ye data kisi JSON file ya Firebase me save kar sakta hai
    }

    res.status(200).json({ received: true });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
