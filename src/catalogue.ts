import type { AuthoredDatasetDescriptor } from './types';
import adultCensus from '../datasets/adult-census/descriptor';
import bankMarketing from '../datasets/bank-marketing/descriptor';
import breastCancerWisconsin from '../datasets/breast-cancer-wisconsin/descriptor';
import compasRecidivism from '../datasets/compas-recidivism/descriptor';
import creditCardDefault from '../datasets/credit-card-default/descriptor';
import germanCredit from '../datasets/german-credit/descriptor';
import heartDisease from '../datasets/heart-disease/descriptor';
import iris from '../datasets/iris/descriptor';
import palmerPenguins from '../datasets/palmer-penguins/descriptor';
import studentDropout from '../datasets/student-dropout/descriptor';
import titanicInquiry from '../datasets/titanic-inquiry/descriptor';

// Each descriptor is checked by its own `satisfies` clause. The cast is needed because TypeScript
// infers a union of normalised object shapes for large literals, which no longer matches the
// `Record<string, string>` of `valueLabels`.
/** Every authored descriptor, ordered by id. */
export const descriptors = [
	adultCensus,
	bankMarketing,
	breastCancerWisconsin,
	compasRecidivism,
	creditCardDefault,
	germanCredit,
	heartDisease,
	iris,
	palmerPenguins,
	studentDropout,
	titanicInquiry
] as readonly AuthoredDatasetDescriptor[];

/**
 * Look a descriptor up by id.
 *
 * @param id - Dataset id.
 * @returns The descriptor, or undefined for an unknown id.
 */
export function getDescriptor(id: string): AuthoredDatasetDescriptor | undefined {
	return descriptors.find((descriptor) => descriptor.id === id);
}
