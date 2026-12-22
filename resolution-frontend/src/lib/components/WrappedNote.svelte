<script lang="ts">
	import recap from '$lib/content/recap.json';

	const n = (value: number) => value.toLocaleString('en-US');
</script>

<section class="wrapped">
	<h2>Resolution has wrapped up!</h2>
	<p>
		{n(recap.participants)} Hack Clubbers signed up and picked {n(recap.pathwaySignups)} pathways
		across {n(recap.publishedWeeks)} weeks of workshops. Thank you to everyone who shipped with us!
	</p>
	<p>
		Every workshop is still here to follow on your own. Looking for what's next? Head to
		<a href="https://hackclub.com">hackclub.com</a>.
	</p>
	<a href="/pathway" class="wrapped-cta"><span>BROWSE THE CURRICULUM</span></a>
</section>

<style>
	.wrapped {
		background: var(--color-bg-dark);
		border-top: 3px solid var(--color-cta-border);
		border-bottom: 3px solid var(--color-cta-border);
		padding: 2.5rem 1.5rem;
		text-align: center;
		font-family: var(--font-primary);
	}

	h2 {
		color: var(--color-gold);
		text-shadow: var(--shadow-glow-gold);
		font-size: clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem);
		font-weight: 600;
		margin: 0 0 1rem 0;
	}

	p {
		color: var(--color-gold-light);
		font-size: clamp(1rem, 0.95rem + 0.3vw, 1.2rem);
		line-height: 1.6;
		max-width: 640px;
		margin: 0 auto 1rem auto;
	}

	a {
		color: var(--color-gold);
	}

	.wrapped-cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 48px;
		margin-top: 0.5rem;
		padding: 0.75rem 1.75rem;
		background: var(--color-cta-bg);
		border: 3px solid var(--color-cta-border);
		border-radius: var(--radius-button);
		text-decoration: none;
		transition: all var(--transition-normal);
	}

	.wrapped-cta:hover {
		background: var(--color-cta-hover);
		transform: scale(1.05);
	}

	.wrapped-cta span {
		color: var(--color-cta-text);
		font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem);
		font-weight: 500;
	}
</style>
