const chatbotResponses = {
  shipping: "We offer Standard Shipping (5-7 business days, $5.99) and Express Shipping (2-3 business days, $12.99). Free shipping on orders over $50!",
  return: "We have a 30-day return policy. Plants must be in original condition. Contact us at support@plantera.com to initiate a return.",
  care: "Each product page has specific care instructions. Generally: water when soil is dry, provide appropriate light, and fertilize monthly during growing season.",
  track: "To track your order, please check your email for tracking information sent after shipment. You can also view order history in your profile.",
  payment: "We accept all major credit cards, PayPal, and Apple Pay. All transactions are secure and encrypted.",
  contact: "Need help? Email us at support@plantera.com or call (555) 123-4567. We're here Monday-Friday, 9 AM - 6 PM EST.",
  hello: "Hello! Welcome to Plantera. How can I help you today? Ask me about products, shipping, care tips, or anything else!",
  hours: "Our customer service is available Monday-Friday, 9 AM - 6 PM EST. However, you can browse and shop 24/7!",
  plant: "We offer a wide variety of indoor plants, outdoor plants, and plant care accessories. Browse our catalog to find the perfect plants for your space!",
  indoor: "Indoor plants like Monstera, Snake Plant, Pothos, and Peace Lily are great for homes and offices. They purify air and are relatively easy to care for.",
  outdoor: "Our outdoor plants include Rose Bushes, Lavender, and vegetable plants. They need full sun and regular watering. Check product details for specific care.",
  price: "Our products range from $5 to $50. Filter products by price range on our shop page to find options within your budget.",
  stock: "Stock availability is shown on each product page. If a product is out of stock, you can contact us to inquire about restocking dates.",
};

exports.handleQuery = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message',
      });
    }

    const lowerMessage = message.toLowerCase();
    let response = "Thanks for your question! For specific inquiries, please email support@plantera.com or check our FAQ page. I can help with shipping, returns, plant care, and order tracking!";

    for (const [keyword, reply] of Object.entries(chatbotResponses)) {
      if (lowerMessage.includes(keyword)) {
        response = reply;
        break;
      }
    }

    res.json({
      success: true,
      response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
