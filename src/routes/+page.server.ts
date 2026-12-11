import { schedule, seasons, teams } from 'pwhl-api';
import type { PageServerLoad } from './$types';

export const load = (async ({ request }) => {
	const requestTimeZone = request.cf?.timezone;
	const timeZone = typeof requestTimeZone === 'string' ? requestTimeZone : 'UTC';
	const date = Temporal.Now.plainDateISO(timeZone).toString();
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
