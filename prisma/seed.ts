import { PrismaClient } from '@prisma/client'
import { projects, skills, blogPosts, personalInfo, experiences, education } from '../src/data/mockData'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clear existing data
  await prisma.contact.deleteMany()
  await prisma.blogPost.deleteMany()
  await prisma.skill.deleteMany()
  await prisma.project.deleteMany()
  await prisma.experience.deleteMany()
  await prisma.education.deleteMany()
  await prisma.personalInfo.deleteMany()

  console.log('🗑️  Cleared existing data')

  // Seed Projects
  for (const project of projects) {
    await prisma.project.create({
      data: {
        id: project.id,
        title: project.title,
        description: project.description,
        longDescription: project.longDescription,
        technologies: project.technologies.join(','),
        category: project.category,
        images: project.images.join(','),
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        featured: project.featured,
        createdAt: project.createdAt,
        status: project.status,
      },
    })
  }
  console.log(`✅ Seeded ${projects.length} projects`)

  // Seed Skills
  for (const skill of skills) {
    await prisma.skill.create({
      data: {
        id: skill.id,
        name: skill.name,
        category: skill.category,
        proficiency: skill.proficiency,
        icon: skill.icon,
        projects: skill.projects.join(','),
      },
    })
  }
  console.log(`✅ Seeded ${skills.length} skills`)

  // Seed Blog Posts
  for (const post of blogPosts) {
    await prisma.blogPost.create({
      data: {
        id: post.id,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        publishedAt: post.publishedAt,
        updatedAt: post.updatedAt,
        tags: post.tags.join(','),
        featured: post.featured,
        readTime: post.readTime,
        slug: post.slug,
        thumbnail: post.thumbnail,
      },
    })
  }
  console.log(`✅ Seeded ${blogPosts.length} blog posts`)

  // Seed Personal Info
  await prisma.personalInfo.create({
    data: {
      name: personalInfo.name,
      title: personalInfo.title,
      bio: personalInfo.bio,
      email: personalInfo.email,
      phone: personalInfo.phone,
      location: personalInfo.location,
      resumeUrl: personalInfo.resumeUrl,
      githubUrl: personalInfo.socialLinks.github,
      linkedinUrl: personalInfo.socialLinks.linkedin,
      twitterUrl: personalInfo.socialLinks.twitter,
      instagramUrl: personalInfo.socialLinks.instagram,
    },
  })
  console.log('✅ Seeded personal info')

  // Seed Experiences
  for (const experience of experiences) {
    await prisma.experience.create({
      data: {
        id: experience.id,
        company: experience.company,
        position: experience.position,
        startDate: experience.startDate,
        endDate: experience.endDate,
        description: experience.description,
        technologies: experience.technologies.join(','),
        current: experience.current,
      },
    })
  }
  console.log(`✅ Seeded ${experiences.length} experiences`)

  // Seed Education
  for (const edu of education) {
    await prisma.education.create({
      data: {
        id: edu.id,
        institution: edu.institution,
        degree: edu.degree,
        field: edu.field,
        startDate: edu.startDate,
        endDate: edu.endDate,
        gpa: edu.gpa,
        description: edu.description,
      },
    })
  }
  console.log(`✅ Seeded ${education.length} education records`)

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })