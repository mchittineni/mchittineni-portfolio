<template>
  <section id="experience" class="section experience">
    <div class="wrap">
      <header class="section-head center" data-reveal>
        <p class="eyebrow">Career so far</p>
        <h2 class="section-title">Work <span class="text-gradient">Experience</span></h2>
        <p class="section-sub">
          Building, securing, and optimizing cloud platforms across AWS, Azure, and GCP, now
          extending into production GenAI engineering.
        </p>
      </header>

      <div class="timeline">
        <article
          v-for="(job, i) in jobs"
          :key="job.role + job.company"
          class="timeline__item"
          data-reveal
          :style="{ '--reveal-delay': (i % 3) * 90 + 'ms' }"
        >
          <span class="timeline__dot"></span>

          <div class="card card-hover job">
            <div class="job__head">
              <div>
                <h3 class="job__role">{{ job.role }}</h3>
                <p class="job__company">{{ job.company }}</p>
              </div>
              <span class="chip job__period">{{ job.period }}</span>
            </div>

            <div class="job__metrics">
              <div v-for="m in job.metrics" :key="m.label" class="metric">
                <div class="metric__value text-gradient">{{ m.value }}</div>
                <div class="metric__label">{{ m.label }}</div>
              </div>
            </div>

            <div class="job__groups">
              <div v-for="group in job.groups" :key="group.title" class="job__group">
                <h4 class="job__group-title">{{ group.title }}</h4>
                <ul class="job__list">
                  <li v-for="(point, p) in group.points" :key="p">{{ point }}</li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { jobs } from '~/content'
</script>

<style scoped>
  .timeline {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  }
  .timeline::before {
    content: '';
    position: absolute;
    left: 0.5rem;
    top: 0.5rem;
    bottom: 0.5rem;
    width: 2px;
    background: linear-gradient(to bottom, var(--accent), var(--accent-2), transparent);
    opacity: 0.4;
  }

  .timeline__item {
    position: relative;
    padding-left: 2.5rem;
  }
  .timeline__dot {
    position: absolute;
    left: 0;
    top: 0.4rem;
    width: 1.1rem;
    height: 1.1rem;
    border-radius: 50%;
    background: var(--accent-grad);
    box-shadow: 0 0 0 5px rgba(129, 140, 248, 0.15);
  }

  .job {
    padding: 1.75rem;
  }
  .job__head {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1.5rem;
  }
  .job__role {
    font-size: 1.35rem;
    font-weight: 700;
    margin: 0;
  }
  .job__company {
    margin: 0.2rem 0 0;
    color: var(--accent);
    font-weight: 500;
  }
  .job__period {
    white-space: nowrap;
  }

  .job__metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
    margin-bottom: 1.75rem;
  }
  /* Three columns are too narrow for the values on a phone. */
  @media (max-width: 560px) {
    .job__metrics {
      grid-template-columns: 1fr;
    }
  }
  .metric {
    text-align: center;
    padding: 1rem 0.5rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
  }
  .metric__value {
    font-size: 1.6rem;
    font-weight: 800;
    line-height: 1;
  }
  .metric__label {
    margin-top: 0.4rem;
    font-size: 0.78rem;
    color: var(--text-dim);
  }

  .job__groups {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .job__group-title {
    font-size: 0.95rem;
    font-weight: 700;
    margin: 0 0 0.75rem;
    color: var(--text);
  }
  .job__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .job__list li {
    position: relative;
    padding-left: 1.4rem;
    font-size: 0.88rem;
    color: var(--text-soft);
    line-height: 1.5;
  }
  .job__list li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.5rem;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0.7;
  }

  @media (min-width: 720px) {
    .job__groups {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
