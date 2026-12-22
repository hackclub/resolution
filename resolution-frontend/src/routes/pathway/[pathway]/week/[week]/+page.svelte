<script lang="ts">
	import WeekLayout from '$lib/components/WeekLayout.svelte';

	let { data } = $props();
</script>

<WeekLayout
	pathwayId={data.pathwayId}
	weekNumber={data.weekNumber}
	title={data.title}
	html={data.html}
/>
