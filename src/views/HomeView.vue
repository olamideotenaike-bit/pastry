<script setup>
const topSelling = [
  {
    name: 'Butter Croissant',
    price: 4.5,
    sold: '128 sold this week',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Chocolate Éclair',
    price: 5.75,
    sold: '96 sold this week',
    image:
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Raspberry Tart',
    price: 6.25,
    sold: '84 sold this week',
    image:
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cinnamon Roll',
    price: 4.95,
    sold: '71 sold this week',
    image:
      'https://images.unsplash.com/photo-1587241321921-91a834d6d191?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Strawberry Danish',
    price: 5.5,
    sold: '68 sold this week',
    image:
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Lemon Macaron',
    price: 2.75,
    sold: '64 sold this week',
    image:
      'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Opera Cake',
    price: 7.5,
    sold: '59 sold this week',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Almond Croissant',
    price: 5.25,
    sold: '54 sold this week',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Blueberry Muffin',
    price: 3.95,
    sold: '51 sold this week',
    image:
      'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Glazed Doughnut',
    price: 3.5,
    sold: '47 sold this week',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
  },
]

const newProducts = [
  {
    name: 'Pistachio Baklava',
    price: 6.5,
    note: 'Just added',
    image:
      'https://images.unsplash.com/photo-1598110750624-207050c4f28c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Matcha Cream Puff',
    price: 5.95,
    note: 'Just added',
    image:
      'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Peach Galette',
    price: 7.25,
    note: 'Just added',
    image:
      'https://images.unsplash.com/photo-1594981449006-3bb015dd305a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Tiramisu Slice',
    price: 6.75,
    note: 'Just added',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  },
]
</script>

<template>
  <section class="banner" aria-label="Pastry banner">
    <img
      class="banner-image"
      src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1800&q=80"
      alt="Fresh pastries arranged on a bakery counter"
    />
    <div class="banner-overlay">
      <p class="kicker">Fresh from the oven</p>
      <h1>Pastries made to be shared.</h1>
      <p class="lede">
        Croissants, tarts, and cakes baked each morning at Flourio Bakerys.
      </p>
      <RouterLink class="cta" to="/product">See our pastries</RouterLink>
    </div>
  </section>

  <section class="top-selling" aria-labelledby="top-selling-heading">
    <div class="section-inner">
      <p class="kicker dark">Customer favorites</p>
      <h2 id="top-selling-heading">Top selling pastries</h2>
      <p class="intro">The pieces people come back for before they sell out.</p>

      <div class="grid">
        <article v-for="pastry in topSelling" :key="pastry.name" class="card">
          <img :src="pastry.image" :alt="pastry.name" />
          <div class="card-body">
            <h3>{{ pastry.name }}</h3>
            <p class="sold">{{ pastry.sold }}</p>
            <p class="price">${{ pastry.price.toFixed(2) }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="new-products" aria-labelledby="new-products-heading">
    <div class="section-inner">
      <p class="kicker dark">Fresh on the case</p>
      <h2 id="new-products-heading">New products</h2>
      <p class="intro">Four new bakes we put out this week.</p>

      <div class="grid-four">
        <article v-for="pastry in newProducts" :key="pastry.name" class="card">
          <img :src="pastry.image" :alt="pastry.name" />
          <div class="card-body">
            <h3>{{ pastry.name }}</h3>
            <p class="sold">{{ pastry.note }}</p>
            <p class="price">${{ pastry.price.toFixed(2) }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner {
  position: relative;
  isolation: isolate;
  min-height: min(72vh, 640px);
  display: grid;
  place-items: center;
  overflow: hidden;
}

.banner-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}

.banner::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgba(44, 24, 16, 0.72) 0%, rgba(44, 24, 16, 0.38) 55%, rgba(44, 24, 16, 0.2) 100%);
}

.banner-overlay {
  width: min(1100px, calc(100% - 40px));
  padding: 72px 0;
  color: var(--cream);
}

.kicker {
  margin: 0 0 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.78rem;
  color: var(--gold);
}

.kicker.dark {
  color: var(--caramel);
}

h1 {
  margin: 0 0 16px;
  max-width: 14ch;
  font-size: clamp(2.6rem, 6vw, 4.6rem);
  line-height: 0.95;
  color: var(--white);
}

.lede {
  margin: 0 0 28px;
  max-width: 38ch;
  font-size: 1.1rem;
  color: var(--cream-dark);
}

.cta {
  display: inline-flex;
  align-items: center;
  padding: 12px 22px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--chocolate);
  font-weight: 500;
}

.cta:hover {
  background: var(--gold-hover);
}

.top-selling,
.new-products {
  padding: 72px 0 24px;
}

.new-products {
  padding-bottom: 88px;
}

.section-inner {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
}

h2 {
  margin: 0 0 10px;
  font-size: clamp(2rem, 4vw, 2.8rem);
}

.intro {
  margin: 0 0 36px;
  max-width: 42ch;
}

.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 18px;
}

.grid-four {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.grid-four .card img {
  height: 190px;
}

.card {
  background: var(--white);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 16px 18px 20px;
}

h3 {
  margin: 0 0 6px;
  font-size: 1.2rem;
}

.sold {
  margin: 0 0 12px;
  font-size: 0.85rem;
  color: var(--caramel);
}

.price {
  margin: 0;
  font-weight: 600;
  color: var(--chocolate);
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .grid,
  .grid-four {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 700px) {
  .banner {
    min-height: 520px;
    place-items: end start;
  }

  .banner-overlay {
    padding: 40px 0 48px;
  }

  .top-selling,
  .new-products {
    padding: 48px 0 24px;
  }

  .new-products {
    padding-bottom: 64px;
  }
}

@media (max-width: 520px) {
  .grid,
  .grid-four {
    grid-template-columns: 1fr;
  }
}
</style>
