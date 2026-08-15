<script setup>
const values = [
  {
    title: 'Small batches',
    copy: 'We bake through the morning instead of all at once, so nothing sits under glass for hours.',
  },
  {
    title: 'Real butter',
    copy: 'Lamination is slow on purpose. The flavor and the shatter of the crust both depend on it.',
  },
  {
    title: 'Season first',
    copy: 'Fruit, spices, and glazes change with what is actually good that week — not a printed calendar.',
  },
]
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <p class="kicker">About us</p>
      <h1>Flour, patience, and a very early oven.</h1>
      <p class="lede">
        Flourio Bakerys is a neighborhood pastry shop built around the case:
        laminated dough the night before, fruit in season, and bakers you can
        actually talk to at the counter.
      </p>
    </div>
  </section>

  <section class="story">
    <div class="story-inner">
      <img
        src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
        alt="Baker dusting pastry dough with flour"
      />
      <div>
        <p class="kicker">Our story</p>
        <h2>It started with the morning bake.</h2>
        <p>
          The name Flourio comes from flour — the quiet start of every pastry we
          make. We opened as a small counter shop with one oven, a few trays of
          croissants, and the habit of finishing work before the neighborhood
          woke up.
        </p>
        <p>
          That rhythm is still how we work. Dough is folded and rested overnight.
          Tarts are filled at sunrise. Cakes leave the kitchen the same morning
          they are glazed. The people who shape the pastry are the same people
          who hand it to you.
        </p>
        <p>
          We keep the menu focused on purpose. A short case, baked in small
          batches, is better than a long list that sits too long.
        </p>
      </div>
    </div>
  </section>

  <section class="values" aria-labelledby="values-heading">
    <div class="values-inner">
      <p class="kicker">How we bake</p>
      <h2 id="values-heading">What we will not rush.</h2>
      <div class="value-grid">
        <article v-for="value in values" :key="value.title" class="value-card">
          <h3>{{ value.title }}</h3>
          <p>{{ value.copy }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="visit">
    <div class="visit-inner">
      <img
        src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80"
        alt="Pastries on the Flourio Bakerys counter"
      />
      <div>
        <p class="kicker">Come by</p>
        <h2>The shop is small. The welcome is not.</h2>
        <p>
          Walk in for a warm croissant, a box for the table, or a cake with a
          day’s notice. We would rather send you home with something baked that
          morning than something that looks perfect and tastes tired.
        </p>
        <RouterLink class="cta" to="/contact">Visit Flourio Bakerys</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--cream-dark);
  padding: 72px 0 64px;
}

.hero-inner,
.story-inner,
.values-inner,
.visit-inner {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
}

.kicker {
  margin: 0 0 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.78rem;
  color: var(--caramel);
}

h1 {
  margin: 0 0 18px;
  max-width: 16ch;
  font-size: clamp(2.4rem, 5vw, 4.2rem);
  line-height: 0.95;
}

.lede {
  margin: 0;
  max-width: 52ch;
  font-size: 1.12rem;
}

.story,
.values,
.visit {
  padding: 72px 0;
}

.story-inner,
.visit-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.story img,
.visit img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 24px;
  box-shadow: var(--shadow);
  display: block;
}

h2 {
  margin: 0 0 16px;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}

.story p,
.visit p {
  margin: 0 0 14px;
}

.value-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 32px;
}

.value-card {
  background: var(--white);
  padding: 28px;
  border-radius: 18px;
  box-shadow: var(--shadow);
}

h3 {
  margin: 0 0 10px;
  font-size: 1.5rem;
}

.value-card p {
  margin: 0;
}

.values {
  background: var(--white);
}

.cta {
  display: inline-flex;
  margin-top: 10px;
  padding: 12px 22px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--chocolate);
  font-weight: 500;
}

.cta:hover {
  background: var(--gold-hover);
}

@media (max-width: 860px) {
  .hero {
    padding: 48px 0 40px;
  }

  .story,
  .values,
  .visit {
    padding: 48px 0;
  }

  .story-inner,
  .visit-inner,
  .value-grid {
    grid-template-columns: 1fr;
  }

  .story img,
  .visit img {
    height: 260px;
  }
}
</style>
