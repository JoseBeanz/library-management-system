import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ---------- Genres (4+) ----------
  const genresData = [
    { name: 'Science Fiction', slug: 'science-fiction' },
    { name: 'Fantasy', slug: 'fantasy' },
    { name: 'Mystery', slug: 'mystery' },
    { name: 'Non-Fiction', slug: 'non-fiction' },
    { name: 'Historical Fiction', slug: 'historical-fiction' },
  ];

  const genres: Record<string, number> = {};
  for (const g of genresData) {
    const genre = await prisma.genre.upsert({
      where: { slug: g.slug },
      update: {},
      create: g,
    });
    genres[g.slug] = genre.id;
  }

  // ---------- Users ----------
  await prisma.user.upsert({
    where: { email: 'librarian@library.test' },
    update: {},
    create: {
      email: 'librarian@library.test',
      name: 'Ada Librarian',
      role: Role.LIBRARIAN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'patron@library.test' },
    update: {},
    create: {
      email: 'patron@library.test',
      name: 'Sam Patron',
      role: Role.PATRON,
    },
  });

  // ---------- Books (15+ across 4+ genres) ----------
  const booksData = [
    // Science Fiction
    {
      title: 'Dune',
      author: 'Frank Herbert',
      isbn: '9780441013593',
      genre: 'science-fiction',
    },
    {
      title: 'Neuromancer',
      author: 'William Gibson',
      isbn: '9780441569595',
      genre: 'science-fiction',
    },
    {
      title: 'The Left Hand of Darkness',
      author: 'Ursula K. Le Guin',
      isbn: '9780441478125',
      genre: 'science-fiction',
    },
    // Fantasy
    {
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      isbn: '9780547928227',
      genre: 'fantasy',
    },
    {
      title: 'A Wizard of Earthsea',
      author: 'Ursula K. Le Guin',
      isbn: '9780547773742',
      genre: 'fantasy',
    },
    {
      title: 'The Name of the Wind',
      author: 'Patrick Rothfuss',
      isbn: '9780756404741',
      genre: 'fantasy',
    },
    {
      title: 'Mistborn',
      author: 'Brandon Sanderson',
      isbn: '9780765311788',
      genre: 'fantasy',
    },
    // Mystery
    {
      title: 'The Big Sleep',
      author: 'Raymond Chandler',
      isbn: '9780394758282',
      genre: 'mystery',
    },
    {
      title: 'Gone Girl',
      author: 'Gillian Flynn',
      isbn: '9780307588371',
      genre: 'mystery',
    },
    {
      title: 'The Hound of the Baskervilles',
      author: 'Arthur Conan Doyle',
      isbn: '9780140437867',
      genre: 'mystery',
    },
    // Non-Fiction
    {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      isbn: '9780062316097',
      genre: 'non-fiction',
    },
    {
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      isbn: '9780201616224',
      genre: 'non-fiction',
    },
    {
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      isbn: '9780374533557',
      genre: 'non-fiction',
    },
    // Historical Fiction
    {
      title: 'The Name of the Rose',
      author: 'Umberto Eco',
      isbn: '9780151446476',
      genre: 'historical-fiction',
    },
    {
      title: 'Wolf Hall',
      author: 'Hilary Mantel',
      isbn: '9780007230204',
      genre: 'historical-fiction',
    },
    {
      title: 'All the Light We Cannot See',
      author: 'Anthony Doerr',
      isbn: '9781476746586',
      genre: 'historical-fiction',
    },
  ];

  for (const b of booksData) {
    await prisma.book.upsert({
      where: { isbn: b.isbn },
      update: {},
      create: {
        title: b.title,
        author: b.author,
        isbn: b.isbn,
        totalCopies: 3,
        availableCopies: 3,
        genreId: genres[b.genre],
      },
    });
  }

  console.log(
    `Seeded ${genresData.length} genres and ${booksData.length} books.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

  const spaces = [
    { name: 'Quiet Study Booth', capacity: 1, description: 'Individual desk for deep focus.' },
    { name: 'Collaboration Room A', capacity: 4, description: 'Whiteboard and monitor included.' },
    { name: 'Group Project Room B', capacity: 8, description: 'Large table for team meetings.' },
  ];
  for (const s of spaces) {
    await prisma.space.upsert({ where: { name: s.name }, update: {}, create: s });
  }