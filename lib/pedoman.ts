import { prisma } from './prisma'
async function prismaCheatSheet() {
  // --- 1. CREATE (Eloquent: User::create([...])) ---
  const newUser = await prisma.user.create({
    data: {
      email: 'budi@mail.com',
      name: 'Budi Gunawan',
      age: 25,
    },
  });

  // --- 2. READ MANY (Eloquent: User::all() atau User::where(...)->get()) ---
  const users = await prisma.user.findMany({
    where: {
      name: { contains: 'Budi' }, // Like %Budi%
      age: { gte: 18 },           // Greater than or equal (>=)
    },
    orderBy: { createdAt: 'desc' },
    take: 10, // Limit
    skip: 0,  // Offset
  });

  // --- 3. READ SINGLE (Eloquent: User::find(id) atau User::where(...)->first()) ---
  const user = await prisma.user.findUnique({
    where: { email: 'budi@mail.com' }, // Hanya bisa untuk field @unique atau @id
  });

  const firstUser = await prisma.user.findFirst({
    where: { name: 'Budi' },
  });

  // --- 4. UPDATE (Eloquent: User::where(...)->update([...])) ---
  const updatedUser = await prisma.user.update({
    where: { id: 1 },
    data: { name: 'Budi Updated' },
  });

  // --- 5. DELETE (Eloquent: User::destroy(id)) ---
  const deletedUser = await prisma.user.delete({
    where: { id: 1 },
  });

  // --- 6. RELATIONSHIPS / EAGER LOADING (Eloquent: User::with('posts')->get()) ---
  const userWithPosts = await prisma.user.findMany({
    include: {
      posts: true, // Ambil semua data posts milik user
    },
  });

  // --- 7. SELECT FIELDS (Eloquent: User::select('name')->get()) ---
  const specificFields = await prisma.user.findMany({
    select: {
      name: true,
      email: true,
      // posts: true, // Bisa juga select relation
    },
  });
}