import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash password
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bookease.com' },
    update: {},
    create: {
      email: 'admin@bookease.com',
      password: hashedPassword,
      name: 'Admin User',
      phone: '+1234567890',
      role: UserRole.ADMIN,
      avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0ea5e9&color=fff',
    },
  });

  // Create Staff Users
  const staff1User = await prisma.user.upsert({
    where: { email: 'john@bookease.com' },
    update: {},
    create: {
      email: 'john@bookease.com',
      password: hashedPassword,
      name: 'John Doe',
      phone: '+1234567891',
      role: UserRole.STAFF,
      avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=a855f7&color=fff',
    },
  });

  const staff2User = await prisma.user.upsert({
    where: { email: 'jane@bookease.com' },
    update: {},
    create: {
      email: 'jane@bookease.com',
      password: hashedPassword,
      name: 'Jane Smith',
      phone: '+1234567892',
      role: UserRole.STAFF,
      avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=10b981&color=fff',
    },
  });

  // Create Staff Profiles
  const staff1 = await prisma.staff.upsert({
    where: { userId: staff1User.id },
    update: {},
    create: {
      userId: staff1User.id,
      bio: 'Senior stylist with 10+ years of experience',
      rating: 4.9,
      totalRatings: 156,
      specialties: ['Hair Styling', 'Color Treatment', 'Haircut'],
      isAvailable: true,
    },
  });

  const staff2 = await prisma.staff.upsert({
    where: { userId: staff2User.id },
    update: {},
    create: {
      userId: staff2User.id,
      bio: 'Expert in modern hair techniques',
      rating: 4.8,
      totalRatings: 142,
      specialties: ['Haircut', 'Beard Trim', 'Hair Styling'],
      isAvailable: true,
    },
  });

  // Create Services
  const services = await Promise.all([
    prisma.service.upsert({
      where: { id: '1' },
      update: {},
      create: {
        id: '1',
        name: 'Hair Styling',
        description: 'Professional hair styling for any occasion',
        category: 'Hair',
        duration: 60,
        price: 80,
        imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
        isActive: true,
      },
    }),
    prisma.service.upsert({
      where: { id: '2' },
      update: {},
      create: {
        id: '2',
        name: 'Haircut',
        description: 'Classic and modern haircuts',
        category: 'Hair',
        duration: 45,
        price: 45,
        imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
        isActive: true,
      },
    }),
    prisma.service.upsert({
      where: { id: '3' },
      update: {},
      create: {
        id: '3',
        name: 'Color Treatment',
        description: 'Professional hair coloring and highlights',
        category: 'Hair',
        duration: 90,
        price: 120,
        imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
        isActive: true,
      },
    }),
    prisma.service.upsert({
      where: { id: '4' },
      update: {},
      create: {
        id: '4',
        name: 'Beard Trim',
        description: 'Professional beard grooming and shaping',
        category: 'Grooming',
        duration: 30,
        price: 25,
        imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
        isActive: true,
      },
    }),
  ]);

  // Link services to staff
  await Promise.all([
    prisma.staffService.create({
      data: { staffId: staff1.id, serviceId: services[0].id },
    }),
    prisma.staffService.create({
      data: { staffId: staff1.id, serviceId: services[1].id },
    }),
    prisma.staffService.create({
      data: { staffId: staff1.id, serviceId: services[2].id },
    }),
    prisma.staffService.create({
      data: { staffId: staff2.id, serviceId: services[1].id },
    }),
    prisma.staffService.create({
      data: { staffId: staff2.id, serviceId: services[3].id },
    }),
  ]);

  // Create Availability for Staff
  const daysOfWeek = [1, 2, 3, 4, 5]; // Monday to Friday
  for (const staff of [staff1, staff2]) {
    for (const day of daysOfWeek) {
      await prisma.availability.create({
        data: {
          staffId: staff.id,
          dayOfWeek: day,
          startTime: '09:00',
          endTime: '17:00',
          isActive: true,
        },
      });
    }
  }

  // Create Client Users
  const clients = await Promise.all([
    prisma.user.upsert({
      where: { email: 'sarah@example.com' },
      update: {},
      create: {
        email: 'sarah@example.com',
        password: hashedPassword,
        name: 'Sarah Johnson',
        phone: '+1234567893',
        role: UserRole.CLIENT,
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=0ea5e9&color=fff',
      },
    }),
    prisma.user.upsert({
      where: { email: 'michael@example.com' },
      update: {},
      create: {
        email: 'michael@example.com',
        password: hashedPassword,
        name: 'Michael Chen',
        phone: '+1234567894',
        role: UserRole.CLIENT,
        avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=a855f7&color=fff',
      },
    }),
  ]);

  console.log('✅ Database seeded successfully!');
  console.log('\n📝 Test Accounts:');
  console.log('Admin: admin@bookease.com / password123');
  console.log('Staff: john@bookease.com / password123');
  console.log('Staff: jane@bookease.com / password123');
  console.log('Client: sarah@example.com / password123');
  console.log('Client: michael@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
