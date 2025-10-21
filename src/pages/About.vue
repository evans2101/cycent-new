<template>
  <section class="about container" ref="aboutRef">
    <!-- Header -->
    <header class="about-header">
      <h1 class="about-title animate-shimmer">SIENA FILM FOUNDATION</h1>
      <p class="about-subtitle animate-shimmer delay-1">Film Production House</p>
    </header>

    <!-- Gallery Section -->
    <div class="gallery">
      <h2 class="section-title animate-slide">FILM GALLERY</h2>
      <div class="gallery-grid">
        <div
            v-for="(img, i) in galleryImages"
            :key="i"
            class="gallery-item animate-slide"
            :style="{ '--delay': `${i * 0.05}s` }"
        >
          <img :src="img" :alt="'Gallery Image ' + (i + 1)" />
        </div>
      </div>
    </div>


    <!-- About Section -->
    <div class="about-content">
      <h2 class="section-title animate-slide">WHO WE ARE</h2>
      <div class="founders">
        <div
            v-for="(founder, i) in founders"
            :key="i"
            class="founder animate-slide"
            :style="{ '--delay': `${i * 0.2}s` }"
        >
          <img :src="founder.photo" :alt="founder.name" class="founder-photo" />
          <div class="founder-info">
            <h3>{{ founder.name }}</h3>
            <p>{{ founder.bio }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Services Section -->
    <div class="services">
      <h2 class="section-title animate-slide">OUR SERVICES</h2>
      <div
          v-for="(service, i) in services"
          :key="i"
          class="service animate-slide"
          :style="{ '--delay': `${i * 0.15}s` }"
      >
        <h3>{{ service.title }}</h3>
        <p>{{ service.description }}</p>
      </div>
    </div>

    <!-- Collaborators Section -->
    <div class="collaborators">
      <h2 class="section-title animate-slide">OUR COLLABORATORS</h2>
      <div class="collaborator-logos">
        <img
            v-for="(col, i) in collaborators"
            :key="i"
            :src="col.logo"
            :alt="col.name"
            class="animate-slide"
            :style="{ '--delay': `${i * 0.1}s` }"
        />
      </div>
    </div>

    <!-- Contact Section -->
    <div class="contact animate-slide">
      <h2 class="section-title">CONTACT US</h2>
      <p>Inquiries: <a href="mailto:lee@siena.film">lee@siena.film</a></p>
      <p>Press: <a href="mailto:press@siena.film">press@siena.film</a></p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';

const aboutRef = ref(null);

const founders = [
  {
    name: 'Dorit Hakim Kramer',
    bio: 'Writer, director, and producer known for award-winning films and TV.',
    photo: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Lee Shira',
    bio: 'Seasoned producer with expertise in drama series, films, and documentaries.',
    photo: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=400&q=80',
  },
];

const services = [
  { title: 'FILM FINANCING', description: 'Providing financial support for film projects to bring creative visions to life.' },
  { title: 'FILM PRODUCTION', description: 'End-to-end production services from concept development to final cut.' },
];

const collaborators = [
  { name: 'A242', logo: 'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=200&q=80' },
  { name: 'A241', logo: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=200&q=80' },
  { name: 'A24', logo: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=200&q=80' },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
  "https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b",
  "https://images.unsplash.com/photo-1485846234645-a62644f84728",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
  "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
];

onMounted(async () => {
  await nextTick();

  const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
  );

  aboutRef.value.querySelectorAll('.animate-slide, .animate-shimmer').forEach(el => {
    observer.observe(el);
  });
});
</script>

<style scoped lang="scss">
.about {
  padding: 60px 10%;
  background: #0d0d0d;
  color: #fff;
  text-align: center;

  .about-header {
    margin-bottom: 60px;

    .about-title {
      font-size: 3rem;
      font-weight: 700;
      letter-spacing: 2px;
      background: linear-gradient(90deg, #ff3c3c, #ff9a3c, #fff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .about-subtitle {
      font-size: 1.5rem;
      font-weight: 400;
      color: #ff9a3c;
      margin-top: 10px;
    }
  }

  .section-title {
    font-size: 2rem;
    margin-bottom: 30px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .founders {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 60px;

    .founder {
      max-width: 300px;
      text-align: left;
      opacity: 0;
      transform: translateY(50px);
      transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
      transition-delay: var(--delay);

      &.in-view {
        opacity: 1;
        transform: translateY(0);
      }

      .founder-photo {
        width: 100%;
        border-radius: 50%;
        margin-bottom: 20px;
      }

      .founder-info h3 {
        font-size: 1.2rem;
        margin-bottom: 10px;
      }

      .founder-info p {
        font-size: 1rem;
        line-height: 1.5;
      }
    }
  }

  .service, .collaborator-logos img, .contact {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: var(--delay);
  }

  .service.in-view, .collaborator-logos img.in-view, .contact.in-view {
    opacity: 1;
    transform: translateY(0);
  }

  .animate-shimmer {
    background: linear-gradient(90deg, #ff3c3c, #ff9a3c, #fff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 5s infinite linear;
  }

  .animate-shimmer.delay-1 {
    animation-delay: 0.5s;
  }

  @keyframes shimmer {
    0% { background-position: -200px 0; }
    100% { background-position: 200px 0; }
  }
}

.gallery {
  margin: 60px 0;

  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
  }

  .gallery-item {
    overflow: hidden;
    border-radius: 10px;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: var(--delay);

    &.in-view {
      opacity: 1;
      transform: translateY(0);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }
}

</style>
