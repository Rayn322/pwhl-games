<script lang="ts">
	import type { GameByDate, Team } from 'pwhl-api';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

{#each data.today as game (game.id)}
	{@const homeTeam = data.teams.find((team) => team.id === game.home_team)}
	{@const visitingTeam = data.teams.find((team) => team.id === game.visiting_team)}
	{#if homeTeam && visitingTeam}
		<div class="flex flex-col gap-4 border-b border-b-black p-4">
			<p class="text-lg font-semibold">{game.game_status}</p>

			{@render teamScore(game, homeTeam, true)}
			{@render teamScore(game, visitingTeam, false)}
		</div>
	{/if}
{:else}
	<p class="p-4 text-lg font-semibold">no games today</p>
{/each}

{#snippet teamScore(game: GameByDate, team: Team, home: boolean)}
	<div class="flex items-center gap-4">
		<p class="text-4xl font-bold">{home ? game.home_goal_count : game.visiting_goal_count}</p>
		<img src={team.team_logo_url} alt={`${team.name} logo`} width="50" height="50" />
		<p class="text-2xl font-bold">{team.name}</p>
	</div>
{/snippet}
