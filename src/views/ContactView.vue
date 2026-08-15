<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: '',
})
const sent = ref(false)

function submit() {
  sent.value = true
}
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <p class="kicker">Contact us</p>
      <h1>Come by, or send a note.</h1>
      <p class="lede">
        Flourio Bakerys is a walk-in pastry shop. Cakes and large boxes are
        happiest with a day’s notice — the morning bake still comes first.
      </p>
    </div>
  </section>

  <section class="contact">
    <div class="contact-inner">
      <div class="details">
        <p class="kicker">Visit the bakery</p>
        <h2>We would rather hand it to you warm.</h2>
        <p>
          Stop in for a croissant, a box for the table, or a question about an
          order. If we are at the oven, we will still get to you.
        </p>

        <ul>
          <li>
            <span>Address</span>
            <strong>12 Butter Lane</strong>
          </li>
          <li>
            <span>Hours</span>
            <strong>Tue–Sun, 7:00am – 4:00pm</strong>
            <em>Closed Mondays for dough rest</em>
          </li>
          <li>
            <span>Email</span>
            <strong>
              <a href="mailto:hello@flouriobakerys.com">hello@flouriobakerys.com</a>
            </strong>
          </li>
          <li>
            <span>Phone</span>
            <strong>
              <a href="tel:+15550142218">(555) 014-2218</a>
            </strong>
          </li>
        </ul>
      </div>

      <form class="form" @submit.prevent="submit">
        <h2>Send a message</h2>
        <p v-if="sent" class="thanks">
          Thank you — Flourio Bakerys will write back soon.
        </p>
        <template v-else>
          <label>
            Name
            <input v-model="form.name" type="text" name="name" required />
          </label>
          <label>
            Email
            <input v-model="form.email" type="email" name="email" required />
          </label>
          <label>
            Message
            <textarea v-model="form.message" name="message" rows="5" required />
          </label>
          <button class="cta" type="submit">Send message</button>
        </template>
      </form>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--cream-dark);
  padding: 72px 0 64px;
}

.hero-inner,
.contact-inner {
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

.contact {
  padding: 72px 0 88px;
}

.contact-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}

h2 {
  margin: 0 0 16px;
  font-size: clamp(1.8rem, 3vw, 2.4rem);
}

.details > p {
  margin: 0 0 28px;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  padding: 16px 0;
  border-top: 1px solid var(--border);
}

li span {
  display: block;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-size: 0.72rem;
  color: var(--caramel);
  margin-bottom: 4px;
}

li strong {
  display: block;
  color: var(--ink);
  font-weight: 600;
}

li em {
  display: block;
  margin-top: 4px;
  font-style: normal;
  font-size: 0.92rem;
}

.form {
  background: var(--white);
  padding: 32px;
  border-radius: 24px;
  box-shadow: var(--shadow);
}

label {
  display: grid;
  gap: 6px;
  margin-bottom: 14px;
  font-size: 0.92rem;
  color: var(--chocolate);
}

input,
textarea {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  background: var(--cream);
  color: var(--ink);
}

input:focus,
textarea:focus {
  outline: 2px solid var(--gold);
  outline-offset: 1px;
}

.cta {
  display: inline-flex;
  border: 0;
  padding: 12px 22px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--chocolate);
  font-weight: 500;
  cursor: pointer;
}

.cta:hover {
  background: var(--gold-hover);
}

.thanks {
  margin: 0;
  color: var(--chocolate);
  font-weight: 500;
}

@media (max-width: 860px) {
  .hero {
    padding: 48px 0 40px;
  }

  .contact {
    padding: 48px 0 64px;
  }

  .contact-inner {
    grid-template-columns: 1fr;
  }
}
</style>
