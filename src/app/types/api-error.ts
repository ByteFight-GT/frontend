import { ProblemDetail } from "./problem-detail";

export class ApiError extends Error {
  name = 'ApiError';
  status: number;
  problem?: ProblemDetail;
  constructor(status: number, problem?: ProblemDetail) {
    super(problem?.title ?? `HTTP ${status}`);
    this.status = status;
    this.problem = problem;
  }
}