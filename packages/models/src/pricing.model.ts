/**
 * Represents a pricing plan or package
 * @public
 */
export interface PricingPlan {
  /**
   * Unique identifier for the plan
   */
  id: string;

  /**
   * Plan name (e.g., "Starter", "Professional", "Premium")
   */
  name: string;

  /**
   * Brief description of the plan
   */
  description: string;

  /**
   * Price label (e.g., "a partir de R$ 2.000", "R$ 5.000/mês")
   */
  priceLabel: string;

  /**
   * List of features included in this plan
   */
  features: string[];

  /**
   * Description of who this plan is ideal for
   */
  idealFor: string;

  /**
   * Whether this plan should be highlighted/recommended
   */
  highlighted: boolean;
}
