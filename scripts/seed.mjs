/**
 * Seed demo accounts, inventory, reviews and rental history.
 *
 * Usage:
 *   npm run seed
 *
 * Reads .env.local / .env from the front-end directory. The database must be
 * the same one configured as BETTER_AUTH_MONGODB_URI. Demo account passwords
 * are intentionally printed at the end so they can be used in the submission.
 */
import { MongoClient, ObjectId } from "mongodb";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // Missing env files are fine; shell variables may be used instead.
  }
}

const uri = process.env.BETTER_AUTH_MONGODB_URI;
if (!uri) {
  console.error(
    [
      "BETTER_AUTH_MONGODB_URI is not set.",
      "Create front-end/.env.local (copy .env.example) and add your MongoDB URI,",
      "then run: npm run seed",
    ].join("\n"),
  );
  process.exit(1);
}

process.env.BETTER_AUTH_SECRET ||= "rentforge-local-dev-secret-change-in-production";
process.env.BETTER_AUTH_URL ||= "http://localhost:3000";
process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||= process.env.BETTER_AUTH_URL;

const { auth, authDb } = await import("../src/lib/auth.js");

const client = new MongoClient(uri);
await client.connect();
const dbName = process.env.BETTER_AUTH_DB_NAME || "equipment-rental";
const db = client.db(dbName);

const users = db.collection("users");
const equipment = db.collection("equipment");
const bookings = db.collection("bookings");
const payments = db.collection("payments");
const favorites = db.collection("favorites");
const reviews = db.collection("reviews");

const DAY = 24 * 60 * 60 * 1000;
const now = new Date();
const daysFromNow = (days) => new Date(now.getTime() + days * DAY);
const later = (date, hours) => new Date(date.getTime() + hours * 60 * 60 * 1000);

const DEMO_OWNER_EMAIL = "owner@rentforge.io";
const DEMO_CUSTOMER_EMAIL = "customer@rentforge.io";
const OWNER_NAME = "Mahmudul Hasan";
const OWNER_IMAGE = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80";

const DEMO_USERS = [
  {
    name: "RentForge Admin",
    email: "admin@rentforge.io",
    password: "Admin@123",
    role: "admin",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: OWNER_NAME,
    email: DEMO_OWNER_EMAIL,
    password: "Owner@123",
    role: "owner",
    image: OWNER_IMAGE,
  },
  {
    name: "Rafiq Ahmed",
    email: DEMO_CUSTOMER_EMAIL,
    password: "Customer@123",
    role: "customer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Ayesha Rahman",
    email: "ayesha@rentforge.io",
    password: "Demo@123",
    role: "customer",
    image: "https://i.pravatar.cc/200?img=47",
  },
  {
    name: "Tanvir Hossain",
    email: "tanvir@rentforge.io",
    password: "Demo@123",
    role: "customer",
    image: "https://i.pravatar.cc/200?img=12",
  },
];

const EQUIPMENT = [
  {
    name: "CAT 320 Hydraulic Excavator",
    description:
      "A 20-tonne excavator for trenching, site prep and demolition. Comes with a 1.2m³ digging bucket, hydraulic thumb and a full tank of diesel. Operator available on request (billed separately).",
    category: "Construction Equipment",
    location: "Gazipur, Dhaka",
    price: 480,
    rentalType: "daily",
    quantity: 2,
    condition: "Excellent",
    brand: "Caterpillar",
    model: "320 GC",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Operators must hold a valid heavy-equipment licence. Fuel is the renter's responsibility. The machine must be returned washed and with the bucket greased. Site damage is not covered.",
    status: "approved",
  },
  {
    name: "Bosch GBH 18V Rotary Hammer Kit",
    description:
      "Cordless SDS-plus rotary hammer with three modes, two 5.0Ah batteries, rapid charger and a 12-piece bit set. Ideal for concrete anchors and small demolition work.",
    category: "Construction Equipment",
    location: "Mohammadpur, Dhaka",
    price: 28,
    rentalType: "daily",
    quantity: 6,
    condition: "Like new",
    brand: "Bosch",
    model: "GBH 18V-26",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Bits are included but consumables are not. Return with batteries charged. A broken bit is charged at replacement cost.",
    status: "approved",
  },
  {
    name: "Sony FX3 Cinema Line Kit",
    description:
      "Full-frame cinema camera kit with two 160GB CFexpress cards, four batteries, dual charger, top handle, cage and a 24-70mm f/2.8 GM lens. Sensor cleaned before every rental.",
    category: "Photography Equipment",
    location: "Gulshan, Dhaka",
    price: 145,
    rentalType: "daily",
    quantity: 3,
    condition: "Excellent",
    brand: "Sony",
    model: "FX3 + 24-70mm GM II",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    terms:
      "A valid ID and a refundable deposit are required. The kit must be returned in its case with all cards formatted by the owner. Water damage voids the deposit.",
    status: "approved",
  },
  {
    name: "Aputure 600D Pro Lighting Kit",
    description:
      "Daylight-balanced COB light with a 2.8m light stand, dome diffuser, softbox and rolling case. Includes a V-mount battery plate and ballast. Great for interviews and product shoots.",
    category: "Photography Equipment",
    location: "Banani, Dhaka",
    price: 95,
    rentalType: "daily",
    quantity: 4,
    condition: "Excellent",
    brand: "Aputure",
    model: "LS 600D Pro",
    image: "https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Do not use the dome diffuser outdoors in wind without sandbags. Return cables coiled, not wrapped around the fixture.",
    status: "approved",
  },
  {
    name: "Ford Transit Cargo Van",
    description:
      "Long-wheelbase cargo van with 11.5m³ of load space, a rear step, tie-down rails and a reversing camera. Perfect for equipment moves and event deliveries.",
    category: "Vehicles & Transportation",
    location: "Tejgaon, Dhaka",
    price: 120,
    rentalType: "daily",
    quantity: 2,
    condition: "Good",
    brand: "Ford",
    model: "Transit 350 LWB",
    image: "https://images.unsplash.com/photo-1543465077-db45d34b88a5?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Driver must be 25+ with a valid licence. 150km/day included; extra kilometres billed at $0.25/km. Fuel is not included.",
    status: "approved",
  },
  {
    name: "Toyota Hilux 4x4 Pickup",
    description:
      "Double-cab 4x4 pickup with a lockable bed, tow hitch and all-terrain tyres. Handles muddy site access and light towing without drama.",
    category: "Vehicles & Transportation",
    location: "Savar, Dhaka",
    price: 150,
    rentalType: "daily",
    quantity: 1,
    condition: "Excellent",
    brand: "Toyota",
    model: "Hilux 2.8 GR-S",
    image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1200&q=80",
    terms:
      "No off-roading beyond marked site access roads. Towing requires prior approval. Return with the same fuel level.",
    status: "approved",
  },
  {
    name: "Massey Ferguson 385 Tractor",
    description:
      "85hp utility tractor with a plough, rotavator and trailer hitch. Well maintained and ready for land preparation, hauling and irrigation work.",
    category: "Agriculture Equipment",
    location: "Manikganj",
    price: 110,
    rentalType: "daily",
    quantity: 2,
    condition: "Good",
    brand: "Massey Ferguson",
    model: "MF 385",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Renter provides diesel. Implements are included but must be cleaned before return. Operator can be arranged for $25/day.",
    status: "approved",
  },
  {
    name: "Kirloskar 5HP Irrigation Pump",
    description:
      "Diesel irrigation pump with a 4-inch suction line, 30m delivery hose and strainer. Reliable for field flooding and tank filling.",
    category: "Agriculture Equipment",
    location: "Keraniganj, Dhaka",
    price: 90,
    rentalType: "weekly",
    quantity: 5,
    condition: "Good",
    brand: "Kirloskar",
    model: "DA-80",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Weekly rate includes one hose set. Fuel and engine oil are the renter's responsibility. Never run the pump dry.",
    status: "approved",
  },
  {
    name: "JBL VTX Line Array PA System",
    description:
      "Complete outdoor PA with eight VTX A8 tops, four B28 subs, Crown amplifiers, a Soundcraft digital mixer and all cabling. Sound engineer available for events.",
    category: "Event Equipment",
    location: "Uttara, Dhaka",
    price: 420,
    rentalType: "daily",
    quantity: 1,
    condition: "Excellent",
    brand: "JBL",
    model: "VTX A8 / B28",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Outdoor use requires covered staging. A $300 deposit applies. Delivery and setup are quoted separately based on venue.",
    status: "approved",
  },
  {
    name: "20ft Modular Stage Platform",
    description:
      "Two 10ft x 10ft stage decks with adjustable legs (40–100cm), guard rails, stairs and skirting. Sets up with two people in under an hour.",
    category: "Event Equipment",
    location: "Badda, Dhaka",
    price: 650,
    rentalType: "weekly",
    quantity: 2,
    condition: "Good",
    brand: "StageLine",
    model: "SL-2020",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Must be assembled on level ground. Not rated for vehicles or scaffolding. Damage to deck panels is charged at replacement cost.",
    status: "approved",
  },
  {
    name: "Epson EB-L20000U Projector",
    description:
      "20,000-lumen WUXGA laser projector with interchangeable lenses, HDMI/SDI inputs and a flight case. Suitable for large venues and outdoor screenings.",
    category: "Electronics",
    location: "Dhanmondi, Dhaka",
    price: 380,
    rentalType: "daily",
    quantity: 2,
    condition: "Excellent",
    brand: "Epson",
    model: "EB-L20000U",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Indoor use only unless a weatherproof enclosure is provided. Allow 20 minutes for cool-down before packing. A technician can be included for $80/day.",
    status: "approved",
  },
  {
    name: "DJI Ronin 4D Cinema Camera",
    description:
      "All-in-one 6K cinema camera with a built-in 4-axis gimbal, LiDAR focus, three lenses and a complete battery kit. Ideal for documentary and commercial work.",
    category: "Electronics",
    location: "Baridhara, Dhaka",
    price: 210,
    rentalType: "daily",
    quantity: 2,
    condition: "Like new",
    brand: "DJI",
    model: "Ronin 4D-6K",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=80",
    terms:
      "A $250 deposit applies. The gimbal must be balanced by the renter before flight. Return all six batteries charged.",
    status: "approved",
  },
  {
    name: "Honda EU22i Portable Generator",
    description:
      "2.2kVA inverter generator with a whisper-quiet engine, eco-throttle and two 16A sockets. Runs lights, monitors and small tools on site.",
    category: "Construction Equipment",
    location: "Mirpur, Dhaka",
    price: 45,
    rentalType: "daily",
    quantity: 4,
    condition: "Good",
    brand: "Honda",
    model: "EU22i",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Fuel is not included. Do not use indoors or in enclosed spaces. Return with the fuel valve closed.",
    status: "approved",
  },
  {
    name: "12m Electric Scissor Lift",
    description:
      "Self-propelled electric scissor lift with a 12m working height, 230kg platform capacity and non-marking tyres. Perfect for indoor fit-out and maintenance work.",
    category: "Construction Equipment",
    location: "Bashundhara, Dhaka",
    price: 380,
    rentalType: "weekly",
    quantity: 1,
    condition: "Excellent",
    brand: "JLG",
    model: "ES1932",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    terms:
      "Operators must complete a familiarisation briefing. Indoor use only. Charging is the renter's responsibility.",
    status: "pending",
  },
  {
    name: "Blackmagic URSA Broadcast Kit",
    description:
      "Broadcast-ready 4K camera with a B4 lens mount, studio viewfinder, fibre back and two V-mount batteries. Recently serviced and sensor-checked.",
    category: "Photography Equipment",
    location: "Motijheel, Dhaka",
    price: 190,
    rentalType: "daily",
    quantity: 1,
    condition: "Good",
    brand: "Blackmagic Design",
    model: "URSA Broadcast G2",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    terms:
      "A technician is required for studio setup. Return the fibre cable coiled separately. Lens caps and body caps must be present.",
    status: "pending",
  },
];

const REVIEWS = [
  {
    name: "Ayesha Rahman",
    role: "Event Planner",
    rating: 5,
    comment:
      "Booked a camera kit for a wedding shoot. The process was smooth, pricing was clear, and pickup was right on time.",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Tanvir Hossain",
    role: "Construction Contractor",
    rating: 5,
    comment:
      "Found an excavator nearby within minutes. Verified owner, fair daily rate, and the booking flow felt trustworthy.",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Nusrat Jahan",
    role: "Small Farm Owner",
    rating: 4,
    comment:
      "Rented irrigation equipment for the season. Loved the transparent terms and the dashboard made tracking easy.",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Imran Kabir",
    role: "Production Manager",
    rating: 5,
    comment:
      "The platform saved us from buying expensive gear. Secure payment and responsive owners made it a great experience.",
    avatar: "https://i.pravatar.cc/150?img=68",
  },
  {
    name: "Sadia Chowdhury",
    role: "Freelance Photographer",
    rating: 5,
    comment:
      "The lighting kit arrived exactly as described, and the owner even walked me through the setup. Renting again next month.",
    avatar: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Rezaul Karim",
    role: "Operations Lead",
    rating: 4,
    comment:
      "We moved an entire office with two vans booked here. The booking records and payment receipts made expenses painless.",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
];

async function ensureUser(entry) {
  const email = entry.email.toLowerCase();
  let doc = await users.findOne({ email });

  if (!doc) {
    try {
      const result = await auth.api.signUpEmail({
        body: {
          name: entry.name,
          email,
          password: entry.password,
          image: entry.image,
        },
      });
      doc = await users.findOne({ email });
      if (!doc && result?.user?.id) {
        doc = await users.findOne({ _id: new ObjectId(String(result.user.id)) });
      }
    } catch (error) {
      if (!String(error?.message || error).toLowerCase().includes("exist")) {
        throw error;
      }
      doc = await users.findOne({ email });
    }
  }

  if (!doc) throw new Error(`Could not create or find user ${email}`);

  await users.updateOne(
    { _id: doc._id },
    {
      $set: {
        name: entry.name,
        image: entry.image,
        role: entry.role,
        emailVerified: true,
        phone: doc.phone || "+880 1700-000000",
        address: doc.address || "Dhaka, Bangladesh",
        updatedAt: new Date(),
      },
    },
  );

  return users.findOne({ _id: doc._id });
}

console.log(`Seeding ${dbName}…`);

const createdUsers = {};
for (const entry of DEMO_USERS) {
  const doc = await ensureUser(entry);
  createdUsers[entry.email] = doc;
  console.log(`  account  ${entry.role.padEnd(8)} ${entry.email}`);
}

const owner = createdUsers[DEMO_OWNER_EMAIL];
const ownerId = owner?._id?.toString() || "";
const ownerEmail = DEMO_OWNER_EMAIL;

for (const [index, item] of EQUIPMENT.entries()) {
  const createdAt = daysFromNow(-(EQUIPMENT.length - index) * 2);
  await equipment.updateOne(
    { name: item.name, ownerEmail },
    {
      $set: {
        ...item,
        ownerId,
        ownerEmail,
        ownerName: owner?.name || OWNER_NAME,
        ownerImage: owner?.image || OWNER_IMAGE,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt },
    },
    { upsert: true },
  );
}
console.log(`  catalog  ${EQUIPMENT.length} listings (${EQUIPMENT.filter((item) => item.status === "pending").length} pending)`);

for (const review of REVIEWS) {
  await reviews.updateOne(
    { name: review.name },
    {
      $set: { ...review },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true },
  );
}
console.log(`  reviews  ${REVIEWS.length} published`);

const approved = await equipment.find({ ownerEmail, status: "approved" }).sort({ price: 1 }).toArray();
const customer = createdUsers[DEMO_CUSTOMER_EMAIL];
const secondCustomer = createdUsers["ayesha@rentforge.io"];

const existingSeedBookings = await bookings.countDocuments({ seedTag: "demo-v1" });
if (existingSeedBookings === 0 && approved.length >= 4) {
  const upcoming = approved.find((item) => item.rentalType === "daily") || approved[0];
  const past = approved.find((item) => item.price > 100 && item.rentalType === "daily") || approved[1];
  const pending = approved.find((item) => item.rentalType === "daily" && item._id !== upcoming._id) || approved[2];
  const cancelled = approved.find((item) => item.rentalType === "daily" && item._id !== past._id) || approved[3];

  const pickup = (item) => ({
    equipmentId: item._id.toString(),
    equipmentName: item.name,
    equipmentImage: item.image,
    category: item.category,
    ownerId,
    ownerEmail,
    ownerName: owner?.name || OWNER_NAME,
  });

  const bookingDocs = [
    {
      ...pickup(upcoming),
      customerId: customer?._id?.toString() || null,
      customerEmail: DEMO_CUSTOMER_EMAIL,
      customerName: customer?.name || "Rafiq Ahmed",
      startDate: daysFromNow(3),
      endDate: daysFromNow(5),
      quantity: 1,
      contactNumber: "+880 1712-345678",
      deliveryAddress: "House 12, Road 7, Dhanmondi, Dhaka",
      notes: "Please confirm the pickup time by phone. Site access is from the north gate.",
      rentalUnits: 2,
      unitPrice: upcoming.price,
      totalAmount: upcoming.price * 2,
      currency: "usd",
      paymentStatus: "paid",
      bookingStatus: "confirmed",
      paidAt: later(daysFromNow(-2), 2),
      createdAt: daysFromNow(-2),
      updatedAt: later(daysFromNow(-2), 2),
      seedTag: "demo-v1",
    },
    {
      ...pickup(past),
      customerId: secondCustomer?._id?.toString() || null,
      customerEmail: "ayesha@rentforge.io",
      customerName: secondCustomer?.name || "Ayesha Rahman",
      startDate: daysFromNow(-22),
      endDate: daysFromNow(-20),
      quantity: 1,
      contactNumber: "+880 1811-223344",
      deliveryAddress: "Road 3, Banani, Dhaka",
      notes: "Delivered to the venue at 8am. Everything worked perfectly.",
      rentalUnits: 2,
      unitPrice: past.price,
      totalAmount: past.price * 2,
      currency: "usd",
      paymentStatus: "paid",
      bookingStatus: "completed",
      paidAt: later(daysFromNow(-24), 1),
      createdAt: daysFromNow(-24),
      updatedAt: daysFromNow(-19),
      completedAt: daysFromNow(-20),
      seedTag: "demo-v1",
    },
    {
      ...pickup(pending),
      customerId: customer?._id?.toString() || null,
      customerEmail: DEMO_CUSTOMER_EMAIL,
      customerName: customer?.name || "Rafiq Ahmed",
      startDate: daysFromNow(9),
      endDate: daysFromNow(11),
      quantity: 1,
      contactNumber: "+880 1712-345678",
      deliveryAddress: "House 12, Road 7, Dhanmondi, Dhaka",
      notes: "Checking availability for a weekend site job.",
      rentalUnits: 2,
      unitPrice: pending.price,
      totalAmount: pending.price * 2,
      currency: "usd",
      paymentStatus: "unpaid",
      bookingStatus: "pending",
      createdAt: daysFromNow(-1),
      updatedAt: daysFromNow(-1),
      seedTag: "demo-v1",
    },
    {
      ...pickup(cancelled),
      customerId: secondCustomer?._id?.toString() || null,
      customerEmail: "ayesha@rentforge.io",
      customerName: secondCustomer?.name || "Ayesha Rahman",
      startDate: daysFromNow(-8),
      endDate: daysFromNow(-7),
      quantity: 1,
      contactNumber: "+880 1811-223344",
      deliveryAddress: "Road 3, Banani, Dhaka",
      notes: "Dates changed — cancelled before pickup.",
      rentalUnits: 1,
      unitPrice: cancelled.price,
      totalAmount: cancelled.price,
      currency: "usd",
      paymentStatus: "paid",
      bookingStatus: "cancelled",
      paidAt: later(daysFromNow(-10), 3),
      createdAt: daysFromNow(-10),
      updatedAt: daysFromNow(-9),
      cancelledBy: "customer",
      cancelledAt: daysFromNow(-9),
      stockRestored: false,
      seedTag: "demo-v1",
    },
  ];

  const insert = await bookings.insertMany(bookingDocs);
  const ids = Object.values(insert.insertedIds);

  const paidBookings = bookingDocs
    .map((doc, index) => ({ doc, id: ids[index] }))
    .filter(({ doc }) => doc.paymentStatus === "paid");

  await payments.deleteMany({ seedTag: "demo-v1" });
  await payments.insertMany(
    paidBookings.map(({ doc, id }, index) => ({
      bookingId: id.toString(),
      stripeSessionId: `seed_cs_demo_${index + 1}`,
      stripePaymentIntentId: `seed_pi_demo_${index + 1}`,
      customerEmail: doc.customerEmail,
      ownerEmail: doc.ownerEmail,
      equipmentId: doc.equipmentId,
      equipmentName: doc.equipmentName,
      amount: doc.totalAmount,
      currency: "usd",
      status: "paid",
      paidAt: doc.paidAt,
      createdAt: doc.createdAt,
      updatedAt: doc.paidAt,
      seedTag: "demo-v1",
    })),
  );

  console.log(`  rentals  ${bookingDocs.length} bookings · ${paidBookings.length} payments`);
} else {
  console.log("  rentals  existing demo bookings kept");
}

// The review form only appears for renters with a completed rental, so make
// sure the main demo customer has one. Existing data is never modified.
if (customer && approved.length) {
  const hasCompleted = await bookings.findOne({
    customerEmail: DEMO_CUSTOMER_EMAIL,
    bookingStatus: "completed",
  });

  if (!hasCompleted) {
    const target =
      approved.find((item) => item.rentalType === "daily" && item.price < 150) ||
      approved.find((item) => item.rentalType === "daily") ||
      approved[approved.length - 1];

    await bookings.insertOne({
      equipmentId: target._id.toString(),
      equipmentName: target.name,
      equipmentImage: target.image,
      category: target.category,
      ownerId,
      ownerEmail,
      ownerName: owner?.name || OWNER_NAME,
      customerId: customer._id?.toString() || null,
      customerEmail: DEMO_CUSTOMER_EMAIL,
      customerName: customer.name || "Rafiq Ahmed",
      startDate: daysFromNow(-14),
      endDate: daysFromNow(-12),
      quantity: 1,
      contactNumber: "+880 1712-345678",
      deliveryAddress: "House 12, Road 7, Dhanmondi, Dhaka",
      notes: "Completed demo rental so the review form can be tried out.",
      rentalUnits: 2,
      unitPrice: target.price,
      totalAmount: target.price * 2,
      currency: "usd",
      paymentStatus: "paid",
      bookingStatus: "completed",
      paidAt: daysFromNow(-16),
      completedAt: daysFromNow(-12),
      createdAt: daysFromNow(-16),
      updatedAt: daysFromNow(-12),
      seedTag: "demo-v1",
    });
    console.log(`  rentals  added a completed demo rental for ${DEMO_CUSTOMER_EMAIL}`);
  }
}

// Ensure the demo customer sees a saved item on the favorites page.
if (customer && approved.length) {
  await favorites.updateOne(
    { userEmail: DEMO_CUSTOMER_EMAIL, equipmentId: approved[0]._id.toString() },
    {
      $setOnInsert: {
        userEmail: DEMO_CUSTOMER_EMAIL,
        equipmentId: approved[0]._id.toString(),
        createdAt: new Date(),
      },
    },
    { upsert: true },
  );
}

await client.close();

console.log("\nDone. Demo credentials:");
console.log("  Admin    admin@rentforge.io    / Admin@123");
console.log("  Owner    owner@rentforge.io    / Owner@123");
console.log("  Customer customer@rentforge.io / Customer@123");
console.log("  Extra    ayesha@rentforge.io   / Demo@123");
console.log("\nRestart the Next.js dev server, then sign in at /login.\n");
process.exit(0);
