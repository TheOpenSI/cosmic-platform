import format from '@commitlint/format';
import type { Formatter, FormatOptions, FormattableProblem, FormattableReport } from '@commitlint/types';

const friendlyMessages: Record<string, string> = {
	'type-enum': 'Use one of the allowed commit types: build, chore, ci, docs, feat, fix, init, perf, refactor, revert, style, test.',
	'type-empty': 'Start the commit message with a type, such as "feat: add login".',
	'subject-empty': 'Add a description: start with a type (e.g. "feat: add login") or use the merged-commit format "<JIRA ticket title> [COSMIC-NNN] (#PR)".',
	'subject-case': 'Write the description in lowercase; do not start it with an uppercase letter.',
	'subject-full-stop': 'Remove the trailing period from the description.',
	'scope-case': 'Write the scope in lowercase.',
	'body-leading-blank': 'Put a blank line between the header and the body.',
	'footer-leading-blank': 'Put a blank line between the body and each footer.',
};

const formatter: Formatter = (report: FormattableReport, options: FormatOptions = {}) => {
	const rewriteProblems = (problems?: FormattableProblem[]) =>
		problems?.map((problem) => {
			const friendly = friendlyMessages[problem.name];
			return friendly ? { ...problem, message: friendly } : problem;
		});
	const results = (report.results ?? []).map((result) => ({
		...result,
		errors: rewriteProblems(result.errors),
		warnings: rewriteProblems(result.warnings),
	}));
	const output = format({ results }, options);
	const hasProblems = results.some(
		(result) => (result.errors?.length ?? 0) + (result.warnings?.length ?? 0) > 0,
	);
	if (!hasProblems) {
		return output;
	}
	return `${output}\nRead docs/conventions/GIT.md for the full commit message conventions.`;
};

export default formatter;