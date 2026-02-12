import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { v4 as uuidv4 } from "uuid";

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const generateId = (prefix: string = ""): string => {
  const uuid = uuidv4().replace(/-/g, "").substring(0, 12);
  return prefix ? `${prefix}_${uuid}` : uuid;
};

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
};

async function seedArticles() {
  console.log("🌱 Seeding articles...");

  const dummyArticles = [
    {
      title: "Makna Ramadhan di Kampus",
      content:
        "<p>Ramadhan bukan hanya ibadah personal, tapi juga momentum untuk membangun kepedulian sosial di lingkungan kampus.</p>",
      excerpt: "Ramadhan bukan hanya ibadah personal...",
      thumbnail: "https://picsum.photos/seed/ramadhan1/800/600",
      category: "renungan",
      week: 1,
      status: "published" as const,
      authorName: "Admin RDK",
    },
    {
      title: "Tips Produktif Saat Puasa",
      content:
        "<p>Bagaimana cara tetap produktif dalam berkuliah sambil menjalankan ibadah puasa? Berikut tipsnya.</p>",
      excerpt: "Tips tetap produktif saat puasa...",
      thumbnail: "https://picsum.photos/seed/produktif/800/600",
      category: "tips",
      week: 1,
      status: "published" as const,
      authorName: "Tim RDK",
    },
    {
      title: "Samudra Ilmu: Kajian Tafsir Al-Baqarah",
      content:
        "<p>Kajian mendalam tentang surah Al-Baqarah ayat 183-185 tentang kewajiban puasa.</p>",
      excerpt: "Kajian tafsir tentang kewajiban puasa...",
      thumbnail: "https://picsum.photos/seed/samudra1/800/600",
      category: "samudra",
      week: 2,
      status: "published" as const,
      authorName: "Ustadz Ahmad",
    },
    {
      title: "Kisah Inspiratif: Pahala di Balik Takjil",
      content:
        "<p>Kisah mahasiswa yang berbagi takjil dan mendapat berkah tak terduga.</p>",
      excerpt: "Kisah inspiratif berbagi takjil...",
      thumbnail: "https://picsum.photos/seed/inspirasi/800/600",
      category: "inspirasi",
      week: 2,
      status: "published" as const,
      authorName: "Redaksi RDK",
    },
    {
      title: "Agenda RDK Minggu Ketiga",
      content: "<p>Rangkaian acara RDK untuk minggu ketiga Ramadhan.</p>",
      excerpt: "Jadwal acara minggu ketiga...",
      thumbnail: null,
      category: "info",
      week: 3,
      status: "draft" as const,
      authorName: "Admin RDK",
    },
    {
      title: "7 Amalan di Akhir Ramadhan",
      content:
        "<p>Amalan-amalan yang dapat dilakukan untuk memaksimalkan pahala di akhir Ramadhan.</p>",
      excerpt: "Amalan untuk akhir Ramadhan...",
      thumbnail: "https://picsum.photos/seed/amalan/800/600",
      category: "renungan",
      week: 3,
      status: "draft" as const,
      authorName: "Tim RDK",
    },
    {
      title: "Samudra Ilmu: Keutamaan Lailatul Qadar",
      content: "<p>Pembahasan tentang keutamaan malam Lailatul Qadar.</p>",
      excerpt: "Memahami keutamaan Lailatul Qadar...",
      thumbnail: "https://picsum.photos/seed/lailatulqadar/800/600",
      category: "samudra",
      week: 4,
      status: "archived" as const,
      authorName: "Ustadz Ahmad",
    },
  ];

  for (const article of dummyArticles) {
    const slug = slugify(article.title);
    const publishedAt = article.status === "published" ? new Date() : null;

    await prisma.article.create({
      data: {
        id: generateId("art"),
        slug,
        publishedAt,
        ...article,
      },
    });

    console.log(`✓ Created: ${article.title}`);
  }

  console.log(`\n✅ Seeded ${dummyArticles.length} articles successfully!`);
}

seedArticles()
  .catch((error) => {
    console.error("❌ Error seeding:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
