import { useState, useEffect } from "react";
import { useReports } from "../context/ReportContext";

const LOCATIONS = [
  "T. Nagar Bus Stand",
  "Anna Nagar Tower Park",
  "Central Railway Station",
  "Velachery MRTS",
  "Guindy Metro Station",
  "Besant Nagar Beach",
  "Adyar Library",
  "Phoenix Marketcity",
  "Koyambedu CMBT",
  "Marina Beach",
];

const OWNERS = [
  "Karthik S",
  "Priya R",
  "Arjun M",
  "Divya K",
  "Surya N",
  "Anitha V",
];

const CATEGORY_DATA = [
  {
    name: "Mobiles",
    items: [
      { title: "iPhone 13 Mini Blue", img: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&h=400&fit=crop&q=80" },
      { title: "Samsung Galaxy S24 Ultra", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=400&fit=crop&q=80" },
      { title: "OnePlus 12 Emerald Green", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=400&fit=crop&q=80" },
      { title: "Google Pixel 8 Obsidian", img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Laptops",
    items: [
      { title: "MacBook Pro 14 Space Grey", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop&q=80" },
      { title: "Dell XPS 13 Silver", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop&q=80" },
      { title: "HP Pavilion 15 Aero", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop&q=80" },
      { title: "Lenovo ThinkPad X1 Carbon", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Tablets",
    items: [
      { title: "iPad Air M2 Starlight", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop&q=80" },
      { title: "Samsung Galaxy Tab S9", img: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&h=400&fit=crop&q=80" },
      { title: "iPad Pro 11 Space Black", img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=400&fit=crop&q=80" },
      { title: "Kindle Paperwhite 11th Gen", img: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Accessories",
    items: [
      { title: "Sony WH-1000XM5 Headphones", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop&q=80" },
      { title: "Apple AirPods Pro 2", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=400&fit=crop&q=80" },
      { title: "Fire-Boltt Smartwatch Black", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop&q=80" },
      { title: "Brown Leather Wallet", img: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Bags",
    items: [
      { title: "Black Canvas Laptop Backpack", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop&q=80" },
      { title: "Brown Leather Messenger Bag", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=400&fit=crop&q=80" },
      { title: "Wildcraft Trekking Rucksack", img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=400&fit=crop&q=80" },
      { title: "Beige Tote Bag", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Documents",
    items: [
      { title: "College ID Card Lanyard", img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop&q=80" },
      { title: "Blue Passport Holder", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=400&fit=crop&q=80" },
      { title: "Brown Document Folder", img: "https://images.unsplash.com/photo-1568667256549-094345857637?w=600&h=400&fit=crop&q=80" },
      { title: "Metro Travel Smart Card", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Keys",
    items: [
      { title: "Silver House Keys Bunch (3)", img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&h=400&fit=crop&q=80" },
      { title: "Hyundai Car Key Fob", img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop&q=80" },
    ],
  },
  {
    name: "Cameras",
    items: [
      { title: "Canon EOS R50 Mirrorless", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop&q=80" },
      { title: "Sony Alpha A6400 Black", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop&q=80" },
      { title: "Fujifilm X-T30 Silver", img: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600&h=400&fit=crop&q=80" },
      { title: "Instax Mini 12 White", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=400&fit=crop&q=80" },
    ],
  },
];

export function useFetchItems() {
  const { items, dispatch } = useReports();
  const [loading, setLoading] = useState(items.length === 0);
  const [error] = useState(null);

  useEffect(() => {
    if (items.length > 0) {
      setLoading(false);
      return;
    }

    const generated = [];
    let counter = 1;
    CATEGORY_DATA.forEach((cat) => {
      cat.items.forEach((item, idx) => {
        generated.push({
          id: `sample-${cat.name.toLowerCase()}-${idx + 1}`,
          title: item.title,
          description: `${item.title} reported under ${cat.name} category. Contact the reporter through the claim form with identifying details to verify ownership.`,
          category: cat.name,
          type: counter % 2 === 0 ? "Found" : "Lost",
          location: LOCATIONS[counter % LOCATIONS.length],
          date: `2026-12-${String((counter % 19) + 1).padStart(2, "0")}`,
          image: item.img,
          ownerId: `demo-user-${counter % 6}`,
          ownerName: OWNERS[counter % OWNERS.length],
          status: "Open",
          claims: [],
        });
        counter++;
      });
    });

    dispatch({ type: "SET_INITIAL_ITEMS", payload: generated });
    setLoading(false);
  }, [items.length, dispatch]);

  return { loading, error };
}
