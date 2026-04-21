const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 3400,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    image:
      "https://images.pexels.com/photos/30385640/pexels-photo-30385640.jpeg",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.",
  },
  {
    id: 3,
    name: "Mouse",
    price: 699,
    image:
      "https://images.pexels.com/photos/13870516/pexels-photo-13870516.jpeg",
    description:
      "Basic mouse for everyday use. Simple design with smooth tracking and reliable performance for daily tasks.",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 4900,
    image:
      "https://images.pexels.com/photos/29593536/pexels-photo-29593536.jpeg",
    description:
      "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
  },
  {
    id: 5,
    name: "USB Cable",
    price: 39,
    image:
      "https://images.pexels.com/photos/33592297/pexels-photo-33592297.jpeg",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop connectivity.",
  },
  {
    id: 6,
    name: "Earphones",
    price: 499,
    image:
      "https://images.pexels.com/photos/18573073/pexels-photo-18573073.jpeg",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
  },
  {
    id: 7,
    name: "Monitor Stand",
    price: 12999,
    image:
      "https://images.pexels.com/photos/7899231/pexels-photo-7899231.jpeg",
    description:
      "Dual monitor stand with adjustable height and tilt. Frees up desk space and improves ergonomics.",
  },
  {
    id: 8,
    name: "Webcam HD",
    price: 2999,
    image:
      "https://images.pexels.com/photos/28940577/pexels-photo-28940577.jpeg",
    description:
      "1080p HD webcam with auto-focus and built-in microphone. Ideal for video calls and streaming.",
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}
