import "dotenv/config";
import mongoose from "mongoose";
import { Product } from "./models/Product";

const products = [
  { _id: "1",  name: "Wool Trench Coat",       description: "A timeless wool trench in deep burgundy. Tailored fit with a relaxed drape.",        price: 4999, cat: "Fashion",   img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80", sizes: ["XS","S","M","L","XL"], stock: 20, active: true },
  { _id: "2",  name: "Silk Slip Dress",         description: "Fluid silk slip dress with adjustable straps. Perfect for day to evening.",           price: 2999, cat: "Fashion",   img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 15, active: true },
  { _id: "3",  name: "Oversized Knit Hoodie",   description: "Chunky knit hoodie in oatmeal. Cozy and effortlessly stylish.",                      price: 1999, cat: "Fashion",   img: "https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=800&q=80", sizes: ["S","M","L","XL"],      stock: 30, active: true },
  { _id: "4",  name: "Pleated Midi Skirt",      description: "Flowing pleated midi skirt in cream. Pairs with everything.",                         price: 1799, cat: "Fashion",   img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 25, active: true },
  { _id: "5",  name: "Linen Wide Trousers",     description: "Relaxed wide-leg linen trousers. Breathable and elegant.",                            price: 2199, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80", sizes: ["XS","S","M","L","XL"], stock: 18, active: true },
  { _id: "6",  name: "Classic Turtleneck",      description: "Fine ribbed turtleneck in wine. A wardrobe essential.",                               price: 1499, cat: "Fashion",   img: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80", sizes: ["S","M","L"],           stock: 22, active: true },
  { _id: "7",  name: "Suede Bucket Bag",        description: "Soft suede bucket bag in cocoa. Spacious and stylish.",                               price: 3499, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80", sizes: ["One Size"],            stock: 10, active: true },
  { _id: "8",  name: "Structured Blazer",       description: "Tailored blazer with clean lines. Office to evening in one piece.",                   price: 3999, cat: "Fashion",   img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", sizes: ["XS","S","M","L","XL"], stock: 12, active: true },
  { _id: "9",  name: "Floral Wrap Dress",       description: "Lightweight floral wrap dress. Effortless and feminine.",                             price: 2499, cat: "Fashion",   img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 20, active: true },
  { _id: "10", name: "Wide Brim Hat",           description: "Classic wide brim hat in camel. The finishing touch to any outfit.",                  price: 1299, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80", sizes: ["One Size"],            stock: 14, active: true },
  { _id: "11", name: "Leather Ankle Boots",     description: "Sleek leather ankle boots with a block heel. Walk with confidence.",                  price: 5499, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80", sizes: ["36","37","38","39","40"], stock: 8, active: true },
  { _id: "12", name: "Striped Oversized Shirt", description: "Relaxed striped shirt in navy and white. Weekend essential.",                         price: 1699, cat: "Fashion",   img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80", sizes: ["S","M","L","XL"],      stock: 28, active: true },
  { _id: "13", name: "Knit Cardigan",           description: "Soft open-front knit cardigan. Layers beautifully over everything.",                  price: 2299, cat: "Fashion",   img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 17, active: true },
  { _id: "14", name: "High-Waist Jeans",        description: "Classic high-waist straight leg jeans in light wash.",                                price: 2799, cat: "Fashion",   img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80", sizes: ["26","28","30","32"],   stock: 22, active: true },
  { _id: "15", name: "Cotton Maxi Dress",       description: "Breezy cotton maxi dress with a relaxed silhouette.",                                 price: 2199, cat: "Fashion",   img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 19, active: true },
  { _id: "16", name: "Casual Linen Shirt",      description: "Lightweight linen shirt in pale blue. Relaxed and breathable.",                       price: 1599, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", sizes: ["S","M","L","XL"],      stock: 24, active: true },
  { _id: "17", name: "Minimalist Tote Bag",     description: "Clean canvas tote in ecru. Room for everything.",                                     price: 1199, cat: "Lifestyle", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80", sizes: ["One Size"],            stock: 30, active: true },
  { _id: "18", name: "Ribbed Crop Top",         description: "Fitted ribbed crop top in terracotta. Style with high-waist anything.",               price: 999,  cat: "Fashion",   img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 35, active: true },
  { _id: "19", name: "Satin Cami",              description: "Silky satin cami in ivory. Dress up or down effortlessly.",                           price: 1399, cat: "Fashion",   img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80", sizes: ["XS","S","M","L"],      stock: 20, active: true },
  { _id: "20", name: "Printed Scarf",           description: "Lightweight printed silk scarf. Wear it a hundred ways.",                             price: 899,  cat: "Lifestyle", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80", sizes: ["One Size"],            stock: 40, active: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI!);
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(products);
    console.log("Seeded", products.length, "products");
  } else {
    console.log("Products already seeded, skipping");
  }
  await mongoose.disconnect();
}

seed().catch((e) => { console.error(e); process.exit(1); });
