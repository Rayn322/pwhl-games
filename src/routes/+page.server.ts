import { schedule, seasons, teams } from 'pwhl-api';
import type { PageServerLoad } from './$types';

export const load = (async () => {
	const date = Temporal.Now.plainDateISO().toString();
	console.log('TODAYS DATE IS ', date);
	const today = await schedule.day(date);
	if (!today.success) {
		throw today.error;
	}

	const currentSeason = await seasons.current();
	if (!currentSeason.success) {
		throw currentSeason.error;
	}

	const currentTeams = await teams.bySeason(currentSeason.data);
	if (!currentTeams.success) {
		throw currentTeams.error;
	}

	return {
		today: today.data,
		teams: currentTeams.data
	};
}) satisfies PageServerLoad;
