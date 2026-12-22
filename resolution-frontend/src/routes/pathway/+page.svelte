<script lang="ts">
	import PlatformBackground from '$lib/components/PlatformBackground.svelte';
	import Icon from '$lib/components/Icon.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Curriculum - Resolution</title>
</svelte:head>

<PlatformBackground>
	<div class="pathways-container">
		<a href="/" class="back-link">
			<Icon icon="back" alt="Back" size={20} />
			Back to Resolution
		</a>

		<header>
			<h1>The Resolution curriculum</h1>
			<p class="subtitle">Every workshop from all six pathways, free to follow on your own.</p>
		</header>

		{#each data.pathways as pathway (pathway.id)}
			<section id={pathway.slug} class="pathway">
				<h2>
					<Icon icon={pathway.icon} color={pathway.color} alt="" size={40} />
					{pathway.label}
				</h2>

				<div class="weeks-grid">
					{#each pathway.weeks as week (week.week)}
						<a href="/pathway/{pathway.slug}/week/{week.week}" class="week-card">
							{#if week.prizeImageUrl}
								<img
									src={week.prizeImageUrl}
									alt=""
									aria-hidden="true"
									class="prize-image"
									loading="lazy"
								/>
							{/if}
							<Icon icon="checkmark" color={pathway.color} alt="" size={32} />
							<span class="week-number">Week {week.week}</span>
							{#if week.title}
								<span class="week-title">{week.title}</span>
							{/if}
						</a>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</PlatformBackground>

<style>
	.pathways-container {
		min-height: 100vh;
		padding: 2rem;
		color: #1a1a2e;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.back-link {
		align-self: flex-start;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: #8492a6;
		text-decoration: none;
		font-size: 0.9rem;
		margin-bottom: 2rem;
	}

	.back-link:hover {
		color: #1a1a2e;
	}

	header {
		text-align: center;
		margin-bottom: 2rem;
	}

	h1 {
		font-size: 2rem;
		margin: 0 0 0.5rem 0;
	}

	.subtitle {
		font-size: 1rem;
		color: #8492a6;
		margin: 0;
	}

	.pathway {
		width: 100%;
		max-width: 800px;
		margin-bottom: 3rem;
		scroll-margin-top: 2rem;
	}

	h2 {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 1.5rem;
		margin: 0 0 1.5rem 0;
	}

	.weeks-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem;
		width: 100%;
	}

	.week-card {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 2rem 1.5rem;
		background: rgba(255, 255, 255, 0.85);
		border: 2px solid #33d6a6;
		border-radius: 16px;
		font-family: 'Kodchasan', sans-serif;
		text-decoration: none;
		transition:
			transform 0.15s,
			border-color 0.15s;
	}

	.week-card:hover {
		transform: translateY(-2px);
		border-color: #af98ff;
	}

	.prize-image {
		position: absolute;
		top: 0;
		right: 0;
		width: 100px;
		height: 100px;
		object-fit: cover;
		pointer-events: none;
		transform: translate(22%, -40%);
		z-index: 2;
	}

	.week-number {
		font-size: 1rem;
		font-weight: 600;
		color: #1a1a2e;
	}

	.week-title {
		font-size: 0.8rem;
		color: #1a1a2e;
		text-align: center;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (max-width: 768px) {
		.weeks-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
