import portfolioData from '../data/portfolio.json';
import type { PortfolioData } from '../types/portfolio';

export const usePortfolio = (): PortfolioData => {
  return portfolioData as PortfolioData;
};
export default usePortfolio;
