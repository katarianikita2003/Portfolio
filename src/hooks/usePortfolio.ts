import portfolioData from '../data/portfolio.json';
import type { PortfolioData } from '../types/portfolio';

const data = portfolioData as PortfolioData;

/** Typed access to the single content source. */
export const usePortfolio = (): PortfolioData => data;
export default usePortfolio;
